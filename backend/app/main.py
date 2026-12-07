from datetime import date
from fastapi import FastAPI, HTTPException
from app.schemas import Job, JobCreate, JobUpdate, Status, Stats
from typing import get_args, Literal

app =  FastAPI(title="HireTrail API", version="0.1.0")

jobs_db: dict[int, Job] = {}
next_id = 1

@app.get("/")
def health_check():
    return {"message" : "HireTrail API is running 🚀"}

@app.get("/stats", response_model=Stats)
def get_stats():
    jobs = list(jobs_db.values())

    # Start every status at 0, so empty statuses still show up
    by_status = {status: 0 for status in get_args(Status)}
    for job in jobs:
        by_status[job.status] += 1

    total = len(jobs)
    responded = by_status["interview"] + by_status["offer"]
    response_rate = round(responded / total * 100) if total else 0

    return Stats(total=total, by_status=by_status, response_rate=response_rate)

@app.get("/jobs", response_model=list[Job])
def list_jobs(
    status: Status | None = None,
    sort: Literal["newest", "oldest"] = "newest",
):
    jobs = list(jobs_db.values())
    if status:
        jobs = [job for job in jobs if job.status == status]

    # Split jobs WITH and WITHOUT a date
    dated = [job for job in jobs if job.date_applied]
    undated = [job for job in jobs if not job.date_applied]

    dated.sort(key=lambda job: job.date_applied, reverse=(sort == "newest"))

    # Jobs without a date always go last
    return dated + undated

@app.get("/jobs/{job_id}", response_model = Job)
def get_job(job_id: int):
    job = jobs_db.get(job_id)
    if job is None:
        raise HTTPException(status_code = 404, detail = "Job not found")
    return job

@app.post("/jobs", response_model = Job, status_code = 201)
def create_job(payload: JobCreate):
    global next_id
    job = Job(id=next_id, **payload.model_dump())
    jobs_db[next_id] = job
    next_id += 1
    return job

@app.patch("/jobs/{job_id}", response_model = Job)
def update_job(job_id: int, payload: JobUpdate):
    job = jobs_db.get(job_id)
    if job is None:
        raise HTTPException(status_code = 404, detail = "Job not found")

    updates = payload.model_dump(exclude_unset = True)

    if "status" in updates and updates["status"] != job.status:
        updates["last_updated"] = date.today()

    updated_job = job.model_copy(update = updates)
    jobs_db[job_id] = updated_job
    return updated_job

@app.delete("jobs/{job_id}", status_code = 204)
def delete_job(job_id: int):
    if job_id not in jobs_db:
        raise HTTPException(status_code = 404, detail = "Job not found")
    del jobs_db[job_id]