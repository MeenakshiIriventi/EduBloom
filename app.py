import os
from flask import Flask, send_from_directory
from flask_cors import CORS

from backend.routes.auth import auth_bp
from backend.routes.productivity import productivity_bp
from backend.routes.dashboard import dashboard_bp
from backend.routes.chat import chat_bp
from backend.routes.analytics import analytics_bp
from backend.routes.classes import classes_bp
from backend.routes.assignments import assignments_bp
from backend.routes.profile import profile_bp

app = Flask(__name__, static_folder='dist', static_url_path='')
CORS(app)

app.register_blueprint(auth_bp)
app.register_blueprint(productivity_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(chat_bp)
app.register_blueprint(analytics_bp)
app.register_blueprint(classes_bp)
app.register_blueprint(assignments_bp)
app.register_blueprint(profile_bp)

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(app.static_folder + '/' + path):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
