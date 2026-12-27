from datetime import date
from typing import Literal, get_args

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import JobModel, UserModel
from app.schemas import Job, JobCreate, JobUpdate, Stats, Status
from app.security import get_current_user

from app.ai import AIError, analyze_match, is_configured

router = APIRouter(tags=["jobs"])

def get_job_or_404(job_id: int, db: Session, user: UserModel) -> JobModel:
    job = db.get(JobModel, job_id)
    if job is None or job.user_id != user.id:
        raise HTTPException(status_code=404, detail="Job not found")

    return job

@router.post("/jobs/{job_id}/analyze", response_model=Job)
def analyze_job(job_id: int, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    job = get_job_or_404(job_id, db, current_user)

    if not is_configured():
        raise HTTPException(status_code=503, detail="AI analysis is not configured on the server")
    if not current_user.resume_text:
        raise HTTPException(status_code=400, detail="Add your resume on the Profile page first")
    if not job.job_description:
        raise HTTPException(status_code=400, detail="Add the job description first")

    try:
        analysis = analyze_match(current_user.resume_text, job.job_description)

    except AIError as e:
        raise HTTPException(status_code=502, detail=str(e))

    job.match_score = analysis.score
    job.match_analysis = analysis.model_dump()
    db.commit()
    db.refresh(job)
    return job



@router.get("/jobs", response_model=list[Job])
def list_jobs(status: Status | None = None, sort: Literal["newest", "oldest"] = "newest", db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    query = select(JobModel).where(JobModel.user_id == current_user.id)

    if status:
        query = query.where(JobModel.status == status)

    order = JobModel.date_applied.desc() if sort == "newest" else JobModel.date_applied.asc()
    query = query.order_by(order.nulls_last(), JobModel.id.desc())
    return db.scalars(query).all()

@router.get("/jobs/{job_id}", response_model=Job)
def get_job(job_id: int, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    return get_job_or_404(job_id, db, current_user)



@router.post("/jobs", response_model=Job, status_code=201)
def create_job(payload: JobCreate, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    job = JobModel(**payload.model_dump(), user_id=current_user.id)
    db.add(job)
    db.commit()
    db.refresh(job)
    return job



@router.patch("/jobs/{job_id}", response_model=Job)
def update_job(job_id: int, payload: JobUpdate, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    job = get_job_or_404(job_id, db, current_user)
    updates = payload.model_dump(exclude_unset=True)

    if "status" in updates and updates["status"] != job.status:
        job.last_updated = date.today()

    for field, value in updates.items():
        setattr(job, field, value)

    db.commit()
    db.refresh(job)
    return job



@router.delete("/jobs/{job_id}", status_code=204)
def delete_job(job_id: int, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    job = get_job_or_404(job_id, db, current_user)

    db.delete(job)
    db.commit()



@router.get("/stats", response_model=Stats)
def get_stats(db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user),):
    rows = db.execute(select(JobModel.status, func.count()).where(JobModel.user_id == current_user.id).group_by(JobModel.status).all())

    by_status = {status: 0 for status in get_args(Status)}
    for status, count in rows:
        by_status[status] = count

    total = sum(by_status.values())
    responded = by_status["interview"] + by_status["offer"]
    response_rate = round(responded / total * 100) if total else 0
    return Stats(total=total, by_status=by_status, response_rate=response_rate)