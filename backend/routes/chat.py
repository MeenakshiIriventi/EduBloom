from flask import Blueprint, request, jsonify
from utils.db import get_db_connection

chat_bp = Blueprint('chat_bp', __name__)

@chat_bp.route('/chat/messages', methods=['GET'])
def get_messages():
    user_id = request.args.get('user_id', 1)  # Default to 1 for demo

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM chat_messages WHERE user_id = ? ORDER BY timestamp DESC LIMIT 50", (user_id,))
    messages = cursor.fetchall()
    conn.close()

    return jsonify([dict(msg) for msg in messages])

@chat_bp.route('/chat/send', methods=['POST'])
def send_message():
    data = request.json
    user_id = data.get('user_id', 1)  # Default to 1 for demo
    message_text = data.get('message')

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO chat_messages (user_id, message)
        VALUES (?, ?)
    """, (user_id, message_text))
    conn.commit()
    message_id = cursor.lastrowid
    conn.close()

    return jsonify({"message": "Sent", "id": message_id})
