from flask import Blueprint, request, jsonify
from utils.db import get_db_connection
from datetime import datetime

productivity_bp = Blueprint('productivity_bp', __name__)

@productivity_bp.route('/timer/start', methods=['POST'])
def start_timer():
    data = request.json
    user_id = data.get('user_id', 1)  # Default to 1 for demo
    start_time = datetime.now().isoformat()

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO productivity_sessions (user_id, start_time)
        VALUES (?, ?)
    """, (user_id, start_time))
    conn.commit()
    session_id = cursor.lastrowid
    conn.close()

    return jsonify({"message": "Timer started", "session_id": session_id})

@productivity_bp.route('/timer/stop', methods=['POST'])
def stop_timer():
    data = request.json
    session_id = data.get('session_id')
    end_time = datetime.now()

    conn = get_db_connection()
    cursor = conn.cursor()

    # Get start time
    cursor.execute("SELECT start_time FROM productivity_sessions WHERE id = ?", (session_id,))
    session = cursor.fetchone()

    if session:
        start_time = datetime.fromisoformat(session['start_time'])
        duration = int((end_time - start_time).total_seconds() / 60)  # Duration in minutes

        cursor.execute("""
            UPDATE productivity_sessions
            SET end_time = ?, duration = ?
            WHERE id = ?
        """, (end_time.isoformat(), duration, session_id))
        conn.commit()

    conn.close()

    return jsonify({"message": "Timer stopped", "duration": f"{duration} minutes"})

@productivity_bp.route('/productivity/stats', methods=['GET'])
def get_productivity_stats():
    user_id = request.args.get('user_id', 1)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT SUM(duration) as total_minutes, COUNT(*) as sessions_count
        FROM productivity_sessions
        WHERE user_id = ? AND end_time IS NOT NULL
    """, (user_id,))
    stats = cursor.fetchone()
    conn.close()

    return jsonify({
        "total_study_time": stats['total_minutes'] or 0,
        "sessions_completed": stats['sessions_count'] or 0
    })
