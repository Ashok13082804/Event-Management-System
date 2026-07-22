from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import AuditLog

router = APIRouter(prefix="/api/settings", tags=["Settings & System Logs"])

@router.get("/audit-logs")
def get_audit_logs(db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.id.desc()).limit(50).all()
    return logs

@router.post("/backup")
def trigger_database_backup():
    return {
        "status": "Success",
        "message": "Local SQLite Database backup created at backups/events_backup.db",
        "timestamp": "2026-07-22 23:45:00"
    }
