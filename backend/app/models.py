import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean, Float, JSON
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, default="Participant", nullable=False)
    department = Column(String, nullable=True)
    college = Column(String, nullable=True)
    avatar_url = Column(String, nullable=True)
    skills = Column(String, nullable=True)
    experience = Column(Text, nullable=True)
    achievements = Column(Text, nullable=True)
    ai_score = Column(Float, default=85.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    registrations = relationship("Registration", back_populates="user")
    certificates = relationship("Certificate", back_populates="user")
    tasks = relationship("VolunteerTask", back_populates="assigned_user")

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    category = Column(String, default="Technical")
    subcategory = Column(String, nullable=True)
    start_time = Column(String, nullable=False)
    end_time = Column(String, nullable=False)
    venue_id = Column(Integer, ForeignKey("venues.id"), nullable=True)
    organizer_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    organizer_name = Column(String, nullable=True, default="Dr. Alex Rivera")
    capacity = Column(Integer, default=100)
    status = Column(String, default="Active")
    priority = Column(String, default="Medium")
    visibility = Column(String, default="Public")
    poster_url = Column(String, nullable=True)
    gallery_json = Column(JSON, default=list)
    schedule_json = Column(JSON, default=list)
    budget_json = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    venue = relationship("Venue", back_populates="events")
    registrations = relationship("Registration", back_populates="event")
    certificates = relationship("Certificate", back_populates="event")
    sponsors = relationship("Sponsor", back_populates="event")
    tasks = relationship("VolunteerTask", back_populates="event")

class Registration(Base):
    __tablename__ = "registrations"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(String, default="Confirmed")
    ticket_code = Column(String, unique=True, index=True)
    qr_code_url = Column(String, nullable=True)
    seat_number = Column(String, nullable=True)
    checked_in = Column(Boolean, default=False)
    check_in_time = Column(String, nullable=True)
    registered_at = Column(DateTime, default=datetime.datetime.utcnow)

    event = relationship("Event", back_populates="registrations")
    user = relationship("User", back_populates="registrations")

class Venue(Base):
    __tablename__ = "venues"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, unique=True)
    building = Column(String, nullable=True)
    room_number = Column(String, nullable=True)
    capacity = Column(Integer, default=100)
    equipment_json = Column(JSON, default=list)
    seating_layout_json = Column(JSON, default=dict)
    available = Column(Boolean, default=True)

    events = relationship("Event", back_populates="venue")

class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    certificate_number = Column(String, unique=True, index=True)
    issue_date = Column(String, nullable=False)
    pdf_url = Column(String, nullable=True)
    digital_signature = Column(String, nullable=True)

    event = relationship("Event", back_populates="certificates")
    user = relationship("User", back_populates="certificates")

class Sponsor(Base):
    __tablename__ = "sponsors"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    name = Column(String, nullable=False)
    package_tier = Column(String, default="Gold")
    amount = Column(Float, default=0.0)
    contract_status = Column(String, default="Signed")

    event = relationship("Event", back_populates="sponsors")

class VolunteerTask(Base):
    __tablename__ = "volunteer_tasks"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    title = Column(String, nullable=False)
    assigned_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    status = Column(String, default="Pending")
    shift_time = Column(String, nullable=True)
    priority = Column(String, default="Medium")

    event = relationship("Event", back_populates="tasks")
    assigned_user = relationship("User", back_populates="tasks")

class RAGDocument(Base):
    __tablename__ = "rag_documents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    document_type = Column(String, default="General")
    doc_metadata = Column(JSON, default=dict)
    uploaded_at = Column(DateTime, default=datetime.datetime.utcnow)

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_email = Column(String, nullable=True)
    action = Column(String, nullable=False)
    details = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
