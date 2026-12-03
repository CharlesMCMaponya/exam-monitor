# System Architecture

**Project:** AI Examination Monitoring System  
**Owner:** Mr Charles  
**Attribution:** Project created by Mr Charles

## 1. Overview
The system uses a multi-process architecture to ensure the user interface remains responsive while the CPU handles heavy computer vision tasks.

## 2. The "Three-Process" Model
1. **Frontend (React):** Runs in the browser. Renders the Apple-inspired UI.
2. **Backend API (FastAPI):** Handles authentication, database queries, and serves data to the frontend. It does *not* process video directly.
3. **AI Worker (Python/OpenCV/YOLO/MediaPipe):** Runs asynchronously to capture camera frames, detect/track persons, and log activity events to the database.

## 3. Technology Stack
- **Backend:** Python 3.11, FastAPI
- **AI/CV:** OpenCV, `ultralytics` (YOLO11n), MediaPipe (Pose)
- **Database:** PostgreSQL
- **Frontend:** React (Vite) + Tailwind CSS

## 4. Folder Structure
```text
exam-monitor/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI entry point
│   │   ├── config.py          # Loads .env variables
│   │   ├── api/               # Routes (auth, exams, alerts)
│   │   ├── database/          # DB connection & SQLAlchemy models
│   │   ├── ai/                # The AI Worker (OpenCV, YOLO, MediaPipe)
│   │   └── schemas/           # Pydantic schemas for data validation
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # REAL secrets (git-ignored)
├── frontend/                  # React app
├── docs/                      # SRS, architecture, guides
├── models/                    # YOLO weights (git-ignored)
└── scripts/                   # Setup scripts