# TODO: Deploy EduBloom to Render

- [ ] Create requirements.txt with Python dependencies (flask, flask-cors, gunicorn)
- [ ] Update app.py for production (use PORT env var, remove debug)
- [ ] Build frontend: `npm run build`
- [ ] Push code to GitHub repository
- [ ] Create Render account and connect to GitHub
- [ ] Deploy backend as Render Web Service (set start command: gunicorn app:app, env vars)
- [ ] Deploy frontend as Render Static Site (build command: npm run build, publish dir: dist)
- [ ] Set environment variables (GEMINI_API_KEY, etc.)
- [ ] Test deployed URLs and functionality
