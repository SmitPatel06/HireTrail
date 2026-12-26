from datetime import date
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict, field_validator, EmailStr
from pydantic.alias_generators import to_camel

Status = Literal["wishlist", "applied", "interview", "offer", "rejected"]

class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, from_attributes=True,)


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

class UserOut(CamelModel):
    id: int
    email: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class JobBase(CamelModel):
    company: str = Field(min_length = 1, max_length = 100)
    role: str = Field(min_length = 1, max_length = 100)
    status: Status = "applied"
    location: str | None = None
    date_applied: date | None = None
    job_link: str | None = None
    notes: str | None = None
    job_description: str | None = Field(default=None, max_length=20000)

    @field_validator("location", "date_applied", "job_link", "notes", mode = "before")
    @classmethod
    def empty_string_to_none(cls, value):
        return value or None

class JobCreate(JobBase):
    pass

class JobUpdate(CamelModel):
    company: str | None = Field(default = None, min_length = 1, max_length = 100)
    role: str | None = Field(default = None, min_length = 1, max_length = 100)
    status: Status | None = None
    location: str | None = None
    date_applied: date | None = None
    job_link: str | None = None
    notes: str | None = None
    job_description: str | None = Field(default=None, max_length=20000)

class MatchAnalysis(CamelModel):
    score: int = Field(ge=0, le=100)
    summary: str
    matched_skills: list[str]
    missing_skills: list[str]
    suggestions: list[str]


class Job(JobBase):
    id: int
    last_updated: date | None = None
    match_score: int | None = None
    match_analysis: MatchAnalysis | None = None

class Stats(CamelModel):
    total: int
    by_status: dict[str, int]
    response_rate: int

class ResumeIn(CamelModel):
    resume_text: str = Field(max_length=20000)

class ResumeOut(CamelModel):
    resume_text: str | None = None