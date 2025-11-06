from flask import Blueprint, request, jsonify
from utils.db import get_db_connection

assignments_bp = Blueprint('assignments_bp', __name__)

@assignments_bp.route('/assignments', methods=['GET'])
def get_assignments():
    user_id = request.args.get('user_id', 1)  # Default to 1 for demo

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM assignments WHERE user_id = ?", (user_id,))
    assignments = cursor.fetchall()
    conn.close()

    return jsonify([dict(assignment) for assignment in assignments])

@assignments_bp.route('/assignments', methods=['POST'])
def create_assignment():
    data = request.json
    user_id = data.get('user_id', 1)  # Default to 1 for demo
    title = data.get('title')
    description = data.get('description')
    due_date = data.get('due_date')

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO assignments (user_id, title, description, due_date)
        VALUES (?, ?, ?, ?)
    """, (user_id, title, description, due_date))
    conn.commit()
    assignment_id = cursor.lastrowid
    conn.close()

    return jsonify({"message": "Assignment created", "id": assignment_id}), 201

@assignments_bp.route('/submit-assignment', methods=['POST'])
def submit_assignment():
    data = request.json
    assignment_id = data.get("id")
    score = data.get("score", 8.5)  # Simulate grading

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE assignments SET status = 'completed', score = ? WHERE id = ?",
                   (score, assignment_id))
    conn.commit()
    conn.close()

    return jsonify({
        "message": "Assignment submitted!",
        "score": score
    })
