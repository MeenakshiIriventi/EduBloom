from flask import Blueprint, jsonify, request
from utils.db import get_db_connection

analytics_bp = Blueprint('analytics_bp', __name__)

@analytics_bp.route('/analytics', methods=['GET'])
def analytics():
    user_id = request.args.get('user_id', 1)  # Default to 1 for demo

    conn = get_db_connection()
    cursor = conn.cursor()

    # Get productivity stats
    cursor.execute("""
        SELECT SUM(duration) as total_minutes, COUNT(*) as sessions_count
        FROM productivity_sessions
        WHERE user_id = ? AND end_time IS NOT NULL
    """, (user_id,))
    productivity = cursor.fetchone()

    # Get assignment stats
    cursor.execute("""
        SELECT COUNT(*) as total_assignments,
               COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_assignments,
               AVG(score) as average_score
        FROM assignments
        WHERE user_id = ?
    """, (user_id,))
    assignments = cursor.fetchone()

    # Get user progress
    cursor.execute("SELECT level, points FROM user_progress WHERE user_id = ?", (user_id,))
    progress = cursor.fetchone()

    conn.close()

    return jsonify({
        "hours_studied": round((productivity['total_minutes'] or 0) / 60, 1),
        "average_score": round(assignments['average_score'] or 0, 1),
        "assignments_completed": assignments['completed_assignments'] or 0,
        "current_level": progress['level'] if progress else 1,
        "total_points": progress['points'] if progress else 0
    })
