from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

# User Schemas
class UserSignup(BaseModel):
    email: str
    password: str
    full_name: str
    role: Optional[str] = "Participant"
    department: Optional[str] = None
    college: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str
    remember_me: Optional[bool] = False

class ForgotPasswordReq(BaseModel):
    email: str

class ResetPasswordReq(BaseModel):
    email: str
    otp: str
    new_password: str

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    department: Optional[str] = None
    college: Optional[str] = None
    avatar_url: Optional[str] = None
    skills: Optional[str] = None
    experience: Optional[str] = None
    achievements: Optional[str] = None
    ai_score: float

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Event Schemas
class EventCreate(BaseModel):
    title: str
    description: Optional[str] = None
    category: Optional[str] = "Technical"
    subcategory: Optional[str] = None
    start_time: str
    end_time: str
    venue_id: Optional[int] = None
    organizer_name: Optional[str] = "Dr. Alex Rivera"
    capacity: Optional[int] = 100
    priority: Optional[str] = "Medium"
    visibility: Optional[str] = "Public"
    poster_url: Optional[str] = None
    gallery_json: Optional[List[str]] = []
    schedule_json: Optional[List[Dict[str, Any]]] = []
    budget_json: Optional[Dict[str, Any]] = {}

class EventResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    category: str
    subcategory: Optional[str] = None
    start_time: str
    end_time: str
    venue_id: Optional[int] = None
    organizer_id: Optional[int] = None
    organizer_name: Optional[str] = "Dr. Alex Rivera"
    capacity: int
    status: str
    priority: str
    visibility: str
    poster_url: Optional[str] = None
    gallery_json: Optional[List[str]] = []
    schedule_json: Optional[List[Dict[str, Any]]] = []
    budget_json: Optional[Dict[str, Any]] = {}
    created_at: datetime

    class Config:
        from_attributes = True

# Registration Schemas
class RegistrationCreate(BaseModel):
    event_id: int
    seat_number: Optional[str] = None

class BulkImportReq(BaseModel):
    event_id: int
    emails: List[str]

class RegistrationResponse(BaseModel):
    id: int
    event_id: int
    user_id: int
    status: str
    ticket_code: str
    qr_code_url: Optional[str] = None
    seat_number: Optional[str] = None
    checked_in: bool
    check_in_time: Optional[str] = None
    registered_at: datetime

    class Config:
        from_attributes = True

# Venue Schemas
class VenueCreate(BaseModel):
    name: str
    building: Optional[str] = None
    room_number: Optional[str] = None
    capacity: Optional[int] = 100
    equipment_json: Optional[List[str]] = []
    seating_layout_json: Optional[Dict[str, Any]] = {}

class VenueResponse(BaseModel):
    id: int
    name: str
    building: Optional[str] = None
    room_number: Optional[str] = None
    capacity: int
    equipment_json: Optional[List[str]] = []
    seating_layout_json: Optional[Dict[str, Any]] = {}
    available: bool

    class Config:
        from_attributes = True

# AI Schemas
class AIChatReq(BaseModel):
    prompt: str
    model: Optional[str] = "llama3"
    use_rag: Optional[bool] = True

class AIGenerateReq(BaseModel):
    type: str
    topic: str
    details: Optional[str] = ""

# Check-in scan schema
class CheckInReq(BaseModel):
    ticket_code: str
    event_id: int
