from datetime import date
from fastapi import FastAPI, HTTPException
from app.schemas import Job, JobCreate, JobUpdate, Status

app =  FastAPI(title="HireTrail API", version="0.1.0")

jobs_db: dict[int, Job] = {}
next_id = 1

@app.get("/")
def health_check():
    return {"message" : "HireTrail API is running 🚀"}

@app.get("/jobs", response_model = list[Job])
def list_jobs(status: Status | None = None):
    jobs = list(jobs_db.values())
    if status:
        jobs = [job for job in jobs if job.status == status]
    return jobs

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