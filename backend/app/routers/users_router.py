from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, AuditLog
from ..schemas import UserResponse
from ..auth import get_current_user, require_roles

router = APIRouter(prefix="/api/users", tags=["Users"])

@router.get("", response_model=List[UserResponse])
def get_users(
    role: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(User)
    if role and role != "All":
        query = query.filter(User.role == role)
    return query.all()

@router.put("/profile", response_model=UserResponse)
def update_profile(
    department: Optional[str] = None,
    college: Optional[str] = None,
    skills: Optional[str] = None,
    experience: Optional[str] = None,
    achievements: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == current_user.id).first()
    if department: user.department = department
    if college: user.college = college
    if skills: user.skills = skills
    if experience: user.experience = experience
    if achievements: user.achievements = achievements

    db.commit()
    db.refresh(user)
    return UserResponse.from_orm(user)

@router.put("/{user_id}/role")
def update_user_role(
    user_id: int,
    new_role: str,
    current_user: User = Depends(require_roles(["Admin", "Super Admin"])),
    db: Session = Depends(get_db)
):
    target = db.query(User).filter(User.id == user_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="User not found")

    target.role = new_role
    db.commit()

    db.add(AuditLog(user_email=current_user.email, action="CHANGE_ROLE", details=f"Changed user {target.email} role to {new_role}"))
    db.commit()

    return {"message": f"Updated {target.email} role to {new_role}"}
