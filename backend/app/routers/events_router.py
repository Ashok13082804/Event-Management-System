from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Event, User, AuditLog
from ..schemas import EventCreate, EventResponse
from ..auth import get_current_user, require_roles

router = APIRouter(prefix="/api/events", tags=["Event Management"])

@router.get("", response_model=List[EventResponse])
def get_events(
    category: Optional[str] = None,
    status_filter: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Event)
    if category and category != "All":
        query = query.filter(Event.category == category)
    if status_filter and status_filter != "All":
        query = query.filter(Event.status == status_filter)
    if search:
        query = query.filter(Event.title.ilike(f"%{search}%") | Event.description.ilike(f"%{search}%"))

    return query.order_by(Event.id.desc()).all()

@router.post("", response_model=EventResponse)
def create_event(
    event_data: EventCreate,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer", "Coordinator"])),
    db: Session = Depends(get_db)
):
    new_event = Event(
        title=event_data.title,
        description=event_data.description,
        category=event_data.category or "Technical",
        subcategory=event_data.subcategory,
        start_time=event_data.start_time,
        end_time=event_data.end_time,
        venue_id=event_data.venue_id,
        organizer_id=current_user.id,
        organizer_name=event_data.organizer_name or current_user.full_name or "Dr. Alex Rivera",
        capacity=event_data.capacity or 100,
        priority=event_data.priority or "Medium",
        visibility=event_data.visibility or "Public",
        poster_url=event_data.poster_url or "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
        gallery_json=event_data.gallery_json or [],
        schedule_json=event_data.schedule_json or [],
        budget_json=event_data.budget_json or {"allocated": 2500, "spent": 1200}
    )
    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    db.add(AuditLog(user_email=current_user.email, action="CREATE_EVENT", details=f"Event ID {new_event.id}: {new_event.title}"))
    db.commit()

    return EventResponse.from_orm(new_event)

@router.get("/{event_id}", response_model=EventResponse)
def get_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return EventResponse.from_orm(event)

@router.put("/{event_id}", response_model=EventResponse)
def update_event(
    event_id: int,
    event_data: EventCreate,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer", "Coordinator"])),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    for key, value in event_data.dict(exclude_unset=True).items():
        setattr(event, key, value)

    db.commit()
    db.refresh(event)

    db.add(AuditLog(user_email=current_user.email, action="UPDATE_EVENT", details=f"Event ID {event.id} updated"))
    db.commit()
    return EventResponse.from_orm(event)

@router.post("/{event_id}/duplicate", response_model=EventResponse)
def duplicate_event(
    event_id: int,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer"])),
    db: Session = Depends(get_db)
):
    original = db.query(Event).filter(Event.id == event_id).first()
    if not original:
        raise HTTPException(status_code=404, detail="Event not found")

    duplicated = Event(
        title=f"{original.title} (Copy)",
        description=original.description,
        category=original.category,
        subcategory=original.subcategory,
        start_time=original.start_time,
        end_time=original.end_time,
        venue_id=original.venue_id,
        organizer_id=current_user.id,
        organizer_name=original.organizer_name,
        capacity=original.capacity,
        priority=original.priority,
        visibility=original.visibility,
        poster_url=original.poster_url,
        gallery_json=original.gallery_json,
        schedule_json=original.schedule_json,
        budget_json=original.budget_json,
        status="Draft"
    )
    db.add(duplicated)
    db.commit()
    db.refresh(duplicated)

    return EventResponse.from_orm(duplicated)

@router.delete("/{event_id}")
def delete_event(
    event_id: int,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer"])),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    db.delete(event)
    db.commit()

    db.add(AuditLog(user_email=current_user.email, action="DELETE_EVENT", details=f"Event ID {event_id} deleted"))
    db.commit()
    return {"message": "Event deleted successfully"}
