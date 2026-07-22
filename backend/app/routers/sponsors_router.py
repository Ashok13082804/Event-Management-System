from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Sponsor, Event, User
from ..auth import get_current_user, require_roles

router = APIRouter(prefix="/api/sponsors", tags=["Sponsorship & Budget"])

@router.get("")
def get_sponsors(event_id: Optional[int] = None, db: Session = Depends(get_db)):
    query = db.query(Sponsor)
    if event_id:
        query = query.filter(Sponsor.event_id == event_id)
    return query.all()

@router.post("")
def add_sponsor(
    event_id: int,
    name: str,
    package_tier: str = "Gold",
    amount: float = 1000.0,
    current_user: User = Depends(require_roles(["Admin", "Event Organizer"])),
    db: Session = Depends(get_db)
):
    sponsor = Sponsor(event_id=event_id, name=name, package_tier=package_tier, amount=amount)
    db.add(sponsor)
    db.commit()
    db.refresh(sponsor)
    return sponsor
