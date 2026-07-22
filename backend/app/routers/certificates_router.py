import uuid
import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Certificate, Event, User, Registration
from ..auth import get_current_user, require_roles

router = APIRouter(prefix="/api/certificates", tags=["Certificates Engine"])

@router.get("")
def get_user_certificates(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    certs = db.query(Certificate).filter(Certificate.user_id == current_user.id).all()
    res = []
    for c in certs:
        res.append({
            "id": c.id,
            "certificate_number": c.certificate_number,
            "event_title": c.event.title,
            "issue_date": c.issue_date,
            "digital_signature": c.digital_signature,
            "recipient_name": current_user.full_name
        })
    return res

@router.post("/generate")
def generate_certificate(
    event_id: int,
    user_id: int,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer"])),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    target_user = db.query(User).filter(User.id == user_id).first()
    if not event or not target_user:
        raise HTTPException(status_code=404, detail="Event or User not found")

    existing = db.query(Certificate).filter(Certificate.event_id == event_id, Certificate.user_id == user_id).first()
    if existing:
        return {
            "certificate_number": existing.certificate_number,
            "event_title": event.title,
            "recipient_name": target_user.full_name,
            "issue_date": existing.issue_date,
            "digital_signature": existing.digital_signature
        }

    cert_num = f"CERT-{uuid.uuid4().hex[:10].upper()}"
    sig = f"SIG-{uuid.uuid4().hex[:16].upper()}"
    today_str = datetime.date.today().strftime("%B %d, %Y")

    new_cert = Certificate(
        event_id=event_id,
        user_id=user_id,
        certificate_number=cert_num,
        issue_date=today_str,
        digital_signature=sig
    )
    db.add(new_cert)
    db.commit()

    return {
        "certificate_number": cert_num,
        "event_title": event.title,
        "recipient_name": target_user.full_name,
        "issue_date": today_str,
        "digital_signature": sig
    }

@router.get("/verify/{certificate_number}")
def verify_certificate(certificate_number: str, db: Session = Depends(get_db)):
    cert = db.query(Certificate).filter(Certificate.certificate_number == certificate_number).first()
    if not cert:
        return {"valid": False, "message": "Certificate Number Not Found"}

    return {
        "valid": True,
        "certificate_number": cert.certificate_number,
        "recipient_name": cert.user.full_name,
        "event_title": cert.event.title,
        "issue_date": cert.issue_date,
        "digital_signature": cert.digital_signature,
        "verified_at": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }
