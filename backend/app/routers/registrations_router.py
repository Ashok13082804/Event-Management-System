import uuid
import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Registration, Event, User, AuditLog
from ..schemas import RegistrationCreate, RegistrationResponse, BulkImportReq
from ..auth import get_current_user, require_roles

router = APIRouter(prefix="/api/registrations", tags=["Registrations"])

@router.get("", response_model=List[RegistrationResponse])
def get_user_registrations(
    event_id: Optional[int] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Registration)
    if current_user.role not in ["Super Admin", "Admin", "Event Organizer"]:
        query = query.filter(Registration.user_id == current_user.id)
    if event_id:
        query = query.filter(Registration.event_id == event_id)

    return query.order_by(Registration.id.desc()).all()

@router.post("", response_model=RegistrationResponse)
def register_for_event(
    reg_data: RegistrationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == reg_data.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    existing = db.query(Registration).filter(
        Registration.event_id == reg_data.event_id,
        Registration.user_id == current_user.id
    ).first()

    if existing:
        # If updating seat number
        if reg_data.seat_number:
            existing.seat_number = reg_data.seat_number
            db.commit()
            db.refresh(existing)
            return RegistrationResponse.from_orm(existing)
        raise HTTPException(status_code=400, detail="Already registered for this event")

    # Check capacity & waitlist
    current_count = db.query(Registration).filter(Registration.event_id == reg_data.event_id, Registration.status == "Confirmed").count()
    status_str = "Confirmed" if current_count < event.capacity else "Waitlist"

    ticket_code = f"TICK-{uuid.uuid4().hex[:8].upper()}"
    qr_url = f"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data={ticket_code}"

    new_reg = Registration(
        event_id=event.id,
        user_id=current_user.id,
        status=status_str,
        ticket_code=ticket_code,
        qr_code_url=qr_url,
        seat_number=reg_data.seat_number
    )
    db.add(new_reg)
    db.commit()
    db.refresh(new_reg)

    db.add(AuditLog(user_email=current_user.email, action="EVENT_REGISTRATION", details=f"Registered for Event {event.title} - Seat {reg_data.seat_number or 'Unassigned'}"))
    db.commit()

    return RegistrationResponse.from_orm(new_reg)

@router.post("/bulk-import")
def bulk_import_registrations(
    req: BulkImportReq,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer"])),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == req.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    imported_count = 0
    for email in req.emails:
        clean_email = email.strip()
        if not clean_email:
            continue

        user = db.query(User).filter(User.email == clean_email).first()
        if not user:
            # Auto-create guest user
            user = User(
                email=clean_email,
                password_hash="bulk_pass",
                full_name=clean_email.split('@')[0].replace('.', ' ').capitalize(),
                role="Participant"
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        existing = db.query(Registration).filter(Registration.event_id == req.event_id, Registration.user_id == user.id).first()
        if not existing:
            ticket_code = f"TICK-{uuid.uuid4().hex[:8].upper()}"
            new_reg = Registration(
                event_id=req.event_id,
                user_id=user.id,
                status="Confirmed",
                ticket_code=ticket_code,
                qr_code_url=f"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data={ticket_code}"
            )
            db.add(new_reg)
            imported_count += 1

    db.commit()
    return {"message": f"Successfully imported {imported_count} registrations for '{event.title}'"}

@router.delete("/{registration_id}")
def cancel_registration(
    registration_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reg = db.query(Registration).filter(Registration.id == registration_id).first()
    if not reg:
        raise HTTPException(status_code=404, detail="Registration not found")

    if reg.user_id != current_user.id and current_user.role not in ["Super Admin", "Admin"]:
        raise HTTPException(status_code=403, detail="Forbidden")

    event_id = reg.event_id
    db.delete(reg)
    db.commit()

    # Promote waitlisted participant
    waitlisted = db.query(Registration).filter(Registration.event_id == event_id, Registration.status == "Waitlist").order_by(Registration.registered_at.asc()).first()
    if waitlisted:
        waitlisted.status = "Confirmed"
        db.commit()

    return {"message": "Registration cancelled successfully"}
