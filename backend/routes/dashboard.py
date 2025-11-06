from flask import Blueprint, jsonify, request
from utils.db import get_db_connection
import random

dashboard_bp = Blueprint('dashboard_bp', __name__)

QUOTES = [
    "Believe in yourself.",
    "Every day is a new beginning.",
    "Consistency is key to success.",
    "Knowledge is power.",
    "Practice makes perfect."
]

@dashboard_bp.route('/dashboard', methods=['GET'])
def dashboard():
    # Get user_id from request (in real app, from session/token)
    user_id = request.args.get('user_id', 1)  # Default to 1 for demo

    conn = get_db_connection()
    cursor = conn.cursor()

    # Get user progress
    cursor.execute("SELECT * FROM user_progress WHERE user_id = ?", (user_id,))
    progress = cursor.fetchone()

    if not progress:
        # Create default progress if none exists
        cursor.execute("INSERT INTO user_progress (user_id) VALUES (?)", (user_id,))
        conn.commit()
        cursor.execute("SELECT * FROM user_progress WHERE user_id = ?", (user_id,))
        progress = cursor.fetchone()

    plant_status = {
        "stage": progress['plant_stage'],
        "level": progress['level'],
        "points": progress['points'],
        "last_watered": progress['last_watered']
    }

    conn.close()

    return jsonify({
        "plant": plant_status,
        "quote": random.choice(QUOTES)
    })
