from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI application
app = FastAPI(
    title="AI Examination Monitoring System",
    description="Backend API for monitoring exams.",
    version="1.0.0"
)

# Allow the React frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, we will restrict this to our React URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "AI Exam Monitoring Backend is running.",
        "attribution": "Project created by Mr Charles"
    }