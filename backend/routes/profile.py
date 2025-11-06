from flask import Blueprint, request, jsonify
from utils.db import get_db_connection

profile_bp = Blueprint('profile_bp', __name__)

@profile_bp.route('/profile', methods=['GET'])
def get_profile():
    user_id = request.args.get('user_id', 1)  # Default to 1 for demo

    conn = get_db_connection()
    cursor = conn.cursor()

    # Get user info
    cursor.execute("SELECT username, email FROM users WHERE id = ?", (user_id,))
    user = cursor.fetchone()

    # Get user progress
    cursor.execute("SELECT level, points FROM user_progress WHERE user_id = ?", (user_id,))
    progress = cursor.fetchone()

    conn.close()

    if user:
        return jsonify({
            "username": user['username'],
            "email": user['email'],
            "level": progress['level'] if progress else 1,
            "points": progress['points'] if progress else 0
        })
    else:
        return jsonify({"error": "User not found"}), 404

@profile_bp.route('/profile/update', methods=['POST'])
def update_profile():
    data = request.json
    user_id = data.get('user_id', 1)  # Default to 1 for demo
    username = data.get('username')
    email = data.get('email')

    conn = get_db_connection()
    cursor = conn.cursor()

    if username:
        cursor.execute("UPDATE users SET username = ? WHERE id = ?", (username, user_id))
    if email:
        cursor.execute("UPDATE users SET email = ? WHERE id = ?", (email, user_id))

    conn.commit()
    conn.close()

    return jsonify({"message": "Profile updated successfully"})
