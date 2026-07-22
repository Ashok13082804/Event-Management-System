import os
from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy import text

from .database import engine, Base, SessionLocal
from .models import User, Event, Venue, Sponsor
from .auth import hash_password

from .routers import (
    auth_router,
    events_router,
    registrations_router,
    users_router,
    ai_router,
    attendance_router,
    certificates_router,
    sponsors_router,
    venues_router,
    analytics_router,
    reports_router,
    settings_router
)

# Base directories
BASE_DIR = Path(__file__).resolve().parent.parent.parent
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"

# Create database tables
Base.metadata.create_all(bind=engine)

# Auto-migrate SQLite schema for missing columns
with engine.connect() as conn:
    try:
        conn.execute(text("ALTER TABLE events ADD COLUMN organizer_name VARCHAR DEFAULT 'Dr. Alex Rivera';"))
        conn.commit()
    except Exception:
        pass
    try:
        conn.execute(text("ALTER TABLE registrations ADD COLUMN seat_number VARCHAR;"))
        conn.commit()
    except Exception:
        pass

app = FastAPI(
    title="AI-Powered Offline Event Management System (Ollama + RAG)",
    version="1.0.0",
    description="Enterprise-grade offline event lifecycle system powered by local LLMs & RAG."
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers
app.include_router(auth_router.router)
app.include_router(events_router.router)
app.include_router(registrations_router.router)
app.include_router(users_router.router)
app.include_router(ai_router.router)
app.include_router(attendance_router.router)
app.include_router(certificates_router.router)
app.include_router(sponsors_router.router)
app.include_router(venues_router.router)
app.include_router(analytics_router.router)
app.include_router(reports_router.router)
app.include_router(settings_router.router)

# Mount Static React Frontend if compiled dist directory exists
if (FRONTEND_DIST / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_DIST / "assets")), name="assets")

@app.get("/{full_path:path}")
async def serve_spa_frontend(full_path: str):
    # API endpoints & docs pass through to router handlers
    if full_path.startswith("api/") or full_path == "docs" or full_path == "openapi.json" or full_path == "redoc":
        return {"status": "API Online", "documentation": "/docs"}

    # Serve static assets or fallback to index.html for Single Page App client-side routing
    requested_path = FRONTEND_DIST / full_path
    if requested_path.exists() and requested_path.is_file():
        return FileResponse(requested_path)
    
    index_file = FRONTEND_DIST / "index.html"
    if index_file.exists():
        return FileResponse(index_file)

    return {
        "status": "Online",
        "system": "Enterprise AI-Powered Offline Event Management System (Ollama + RAG)",
        "version": "1.0.0",
        "documentation": "/docs"
    }

@app.on_event("startup")
def seed_database():
    """Seed initial demo data if database is empty."""
    db = SessionLocal()
    try:
        if db.query(User).count() == 0:
            # Seed Admin User
            admin = User(
                email="admin@event.org",
                password_hash=hash_password("admin123"),
                full_name="Sarah Jenkins (Super Admin)",
                role="Super Admin",
                department="Computer Science & AI",
                college="Institute of Technology",
                skills="Event Orchestration, AI Systems, Leadership"
            )
            organizer = User(
                email="organizer@event.org",
                password_hash=hash_password("organizer123"),
                full_name="Dr. Alex Rivera",
                role="Event Organizer",
                department="Robotics Lab",
                college="Institute of Technology"
            )
            student = User(
                email="student@event.org",
                password_hash=hash_password("student123"),
                full_name="Jordan Lee",
                role="Student",
                department="Data Science",
                college="Institute of Technology"
            )
            db.add_all([admin, organizer, student])
            db.commit()

            # Seed Venue
            venue1 = Venue(
                name="Grand Tech Auditorium",
                building="Innovation Wing",
                room_number="Auditorium A",
                capacity=350,
                equipment_json=["Dual 4K Projectors", "Surround Sound", "Gigabit Wifi", "Stage Lighting"]
            )
            venue2 = Venue(
                name="AI Innovation Lab 3",
                building="Turing Block",
                room_number="Lab 302",
                capacity=80,
                equipment_json=["High-Performance Workstations", "Smartboards", "Power Backup"]
            )
            db.add_all([venue1, venue2])
            db.commit()

            # Seed Sample Events
            e1 = Event(
                title="National AI & Hackathon Summit 2026",
                description="36-hour offline hackathon creating autonomous AI agents and local ML pipelines for modern software engineering.",
                category="Hackathon",
                subcategory="Artificial Intelligence",
                start_time="2026-08-10 09:00",
                end_time="2026-08-11 21:00",
                venue_id=venue1.id,
                organizer_id=organizer.id,
                organizer_name="Dr. Alex Rivera",
                capacity=300,
                priority="High",
                visibility="Public",
                poster_url="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&auto=format&fit=crop&q=80",
                schedule_json=[
                    {"time": "09:00 AM", "title": "Opening Keynote & Rules", "speaker": "Dr. Alex Rivera"},
                    {"time": "11:00 AM", "title": "Hacking Begins", "speaker": "All Participants"},
                    {"time": "04:00 PM", "title": "Mentorship Checkpoint", "speaker": "Judges Panel"}
                ],
                budget_json={"allocated": 5000, "spent": 3200}
            )

            e2 = Event(
                title="Offline RAG & LLM Masterclass",
                description="Deep dive into embedding generation, vector stores, ChromaDB, and running Ollama Llama3 completely local.",
                category="Workshop",
                subcategory="Machine Learning",
                start_time="2026-08-15 14:00",
                end_time="2026-08-15 18:00",
                venue_id=venue2.id,
                organizer_id=admin.id,
                organizer_name="Sarah Jenkins",
                capacity=75,
                priority="Medium",
                visibility="Public",
                poster_url="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
                schedule_json=[
                    {"time": "02:00 PM", "title": "Vector Embeddings & Math", "speaker": "Sarah Jenkins"},
                    {"time": "03:30 PM", "title": "Building Local RAG with Python", "speaker": "Sarah Jenkins"}
                ],
                budget_json={"allocated": 1200, "spent": 450}
            )
            db.add_all([e1, e2])
            db.commit()

    finally:
        db.close()
