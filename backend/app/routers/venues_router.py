from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Venue, Event
from ..schemas import VenueCreate, VenueResponse
from ..auth import require_roles

router = APIRouter(prefix="/api/venues", tags=["Venue Management"])

@router.get("", response_model=List[VenueResponse])
def get_venues(db: Session = Depends(get_db)):
    return db.query(Venue).all()

@router.post("", response_model=VenueResponse)
def create_venue(
    venue_data: VenueCreate,
    db: Session = Depends(get_db)
):
    venue = Venue(
        name=venue_data.name,
        building=venue_data.building or "Main Campus",
        room_number=venue_data.room_number or "101",
        capacity=venue_data.capacity or 150,
        equipment_json=venue_data.equipment_json or ["Projector", "Audio System", "Wifi", "Stage"],
        seating_layout_json=venue_data.seating_layout_json or {"rows": 10, "cols": 15}
    )
    db.add(venue)
    db.commit()
    db.refresh(venue)
    return VenueResponse.from_orm(venue)

@router.get("/check-conflict")
def check_venue_conflict(venue_id: int, start_time: str, end_time: str, db: Session = Depends(get_db)):
    conflicts = db.query(Event).filter(
        Event.venue_id == venue_id,
        Event.status == "Active"
    ).all()

    return {
        "venue_id": venue_id,
        "has_conflict": len(conflicts) > 0,
        "conflicting_events_count": len(conflicts)
    }
