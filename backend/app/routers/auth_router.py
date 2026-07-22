import random
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, AuditLog
from ..schemas import UserSignup, UserLogin, UserResponse, TokenResponse, ForgotPasswordReq, ResetPasswordReq
from ..auth import hash_password, verify_password, create_access_token, get_current_user, OTP_STORE

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/signup", response_model=TokenResponse)
def signup(user_data: UserSignup, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user_data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(
        email=user_data.email,
        password_hash=hash_password(user_data.password),
        full_name=user_data.full_name,
        role=user_data.role or "Participant",
        department=user_data.department or "Computer Science",
        college=user_data.college or "Institute of Technology"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Log action
    db.add(AuditLog(user_email=new_user.email, action="USER_SIGNUP", details=f"Role: {new_user.role}"))
    db.commit()

    token = create_access_token({"sub": new_user.email})
    return TokenResponse(access_token=token, user=UserResponse.from_orm(new_user))

@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == login_data.email).first()
    if not user or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Log action
    db.add(AuditLog(user_email=user.email, action="USER_LOGIN", details="Login successful"))
    db.commit()

    token = create_access_token({"sub": user.email})
    return TokenResponse(access_token=token, user=UserResponse.from_orm(user))

@router.post("/forgot-password")
def forgot_password(req: ForgotPasswordReq, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User email not found")

    otp = str(random.randint(100000, 999999))
    OTP_STORE[req.email] = otp
    return {"message": "OTP sent successfully (Simulated Local Mode)", "otp_code": otp}

@router.post("/reset-password")
def reset_password(req: ResetPasswordReq, db: Session = Depends(get_db)):
    if req.email not in OTP_STORE or OTP_STORE[req.email] != req.otp:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")

    user = db.query(User).filter(User.email == req.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.password_hash = hash_password(req.new_password)
    db.commit()
    del OTP_STORE[req.email]
    return {"message": "Password reset successfully"}

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse.from_orm(current_user)
