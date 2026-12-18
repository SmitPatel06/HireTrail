from contextlib import asynccontextmanager
from datetime import date
from typing import Literal, get_args

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import Base, engine, get_db
from app.models import JobModel
from app.schemas import Job, JobCreate, JobUpdate, Stats, Status
from app.config import settings

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield

app =  FastAPI(title="HireTrail API", version="0.2.0", lifespan=lifespan)

app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["*"], allow_headers=["*"],)

def get_job_or_404(job_id: int, db: Session) -> JobModel:
    job = db.get(JobModel, job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Job Not Found")
    return job

@app.get("/")
def health_check():
    return {"Message" : "HireTrail API is running."}

@app.get("/jobs", response_model=list[Job])
def list_jobs(status: Status | None = None, sort: Literal["newest", "oldest"] = "newest", db: Session = Depends(get_db),):
    query = select(JobModel)
    if status:
        query = query.where(JobModel.status == status)

    order = JobModel.date_applied.desc() if sort == "newest" else JobModel.date_applied.asc()
    query = query.order_by(order.nulls_last(), JobModel.id.desc())

    return db.scalars(query).all()

@app.get("/jobs/{job_id}", response_model=Job)
def get_job(job_id: int, db: Session = Depends(get_db)):
    return get_job_or_404(job_id, db)

@app.post("/jobs", response_model=Job, status_code=201)
def create_job(payload: JobCreate, db: Session = Depends(get_db)):
    job = JobModel(**payload.model_dump())
    db.add(job)
    db.commit()
    db.refresh(job)
    return job

@app.patch("/jobs/{job_id}", response_model=Job)
def update_job(job_id: int, payload: JobUpdate, db: Session = Depends(get_db)):
    job = get_job_or_404(job_id, db)
    updates = payload.model_dump(exclude_unset=True)

    if "status" in updates and updates["status"] != job.status:
        job.last_updated = date.today()

    for field, value in updates.items():
        setattr(job, field, value)


    db.commit()
    db.refresh(job)
    return job

@app.delete("/jobs/{job_id}", status_code=204)
def delete_job(job_id: int, db: Session = Depends(get_db)):
    job = get_job_or_404(job_id, db)
    db.delete(job)
    db.commit()

@app.get("/stats", response_model=Stats)
def get_status(db: Session = Depends(get_db)):
    rows = db.execute(select(JobModel.status, func.count()).group_by(JobModel.status)).all()

    by_status = {status: 0 for status in get_args(Status)}
    for status, count in rows:
        by_status[status] = count

    total = sum(by_status.values())
    responded = by_status["interview"] + by_status["offer"]
    response_rate = round(responded / total * 100) if total else 0

    return Stats(total=total, by_status=by_status, response_rate=response_rate)