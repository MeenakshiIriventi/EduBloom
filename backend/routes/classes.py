from flask import Blueprint, jsonify, request
from utils.db import get_db_connection

classes_bp = Blueprint('classes_bp', __name__)

@classes_bp.route('/classes', methods=['GET'])
def get_classes():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM classes")
    classes = cursor.fetchall()
    conn.close()

    return jsonify([dict(cls) for cls in classes])

@classes_bp.route('/classes', methods=['POST'])
def create_class():
    data = request.json
    title = data.get('title')
    topic = data.get('topic')
    time = data.get('time')
    instructor = data.get('instructor')

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO classes (title, topic, time, instructor)
        VALUES (?, ?, ?, ?)
    """, (title, topic, time, instructor))
    conn.commit()
    class_id = cursor.lastrowid
    conn.close()

    return jsonify({"message": "Class created", "id": class_id}), 201

@classes_bp.route('/recordings', methods=['GET'])
def get_recordings():
    # For now, return dummy recordings - in real app, would have recordings table
    return jsonify([
        {"id": 1, "title": "Class 1 Recording", "url": "/videos/class1.mp4", "date": "2025-01-15"},
        {"id": 2, "title": "Class 2 Recording", "url": "/videos/class2.mp4", "date": "2025-01-16"}
    ])
