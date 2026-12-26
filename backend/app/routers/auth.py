from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import UserModel
from app.schemas import Token, UserCreate, UserOut
from app.security import (create_access_token, get_current_user, hash_password, verify_password)

from app.schemas import ResumeIn, ResumeOut


router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=Token, status_code=201)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    email = payload.email.lower()
    existing = db.scalar(select(UserModel).where(UserModel.email == email))
    if existing:
        raise HTTPException(status_code=409, detail="An account with this email is already exists.")

    user = UserModel(email=email, hashed_password=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return Token(access_token=create_access_token(user.id))

@router.post("/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.scalar(select(UserModel).where(UserModel.email == form.username.lower()))
    if user is None or not verify_password(form.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password", headers={"WWW-Authenticate": "Bearer"},)

    return Token(access_token=create_access_token(user.id))

@router.get("/me", response_model=UserOut)
def me(current_user: UserModel = Depends(get_current_user)):
    return current_user

@router.get("/me/resume", response_model=ResumeOut)
def get_resume(current_user: UserModel = Depends(get_current_user)):
    return ResumeOut(resume_text=current_user.resume_text)

@router.put("/me/resume", response_model=ResumeOut)
def save_resume(payload: ResumeIn, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    current_user.resume_text = payload.resume_text or None
    db.commit()
    return ResumeOut(resume_text=current_user.resume_text)