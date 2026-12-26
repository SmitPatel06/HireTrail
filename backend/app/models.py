from datetime import date, datetime
from sqlalchemy import Date, DateTime, String, Text, func, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class UserModel(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    resume_text: Mapped[str | None] = mapped_column(Text)

class JobModel(Base):
    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    company: Mapped[str] = mapped_column(String(100))
    role: Mapped[str] = mapped_column(String(100))
    status: Mapped[str] = mapped_column(String(20), default="applied", index=True)
    location: Mapped[str | None] = mapped_column(String(100))
    date_applied: Mapped[date | None] = mapped_column(Date)
    job_link: Mapped[str | None] = mapped_column(String(500))
    notes: Mapped[str | None] = mapped_column(Text)
    last_updated: Mapped[date | None] = mapped_column(Date)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    job_description: Mapped[str | None] = mapped_column(Text)
    match_score: Mapped[int | None]
    match_analysis: Mapped[dict | None] = mapped_column(JSON)