from fastapi import APIRouter,Depends,Query
from sqlalchemy.orm import Session
from schema import JobCreate, JobUpdate, JobResponse, JobStatus
from models import Job
from database import get_db
from dependency import get_job_or_404

router = APIRouter(prefix="/jobs", tags=["Jobs"])

@router.get("/", response_model=list[JobResponse])
def read_jobs(db: Session = Depends(get_db),
    status: JobStatus | None = None,
    company: str | None = None,
    location: str | None = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    sort_by: str = "id",
    sort_order: str = Query(
    "asc",
    pattern="^(asc|desc)$"
)):
    query= db.query(Job)
    if status:
        query = query.filter(Job.status == status)
    if company:
        query = query.filter(
    Job.company.ilike(f"%{company}%"))
    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))

    if sort_by == "company":
        sort_column = Job.company
    elif sort_by == "date_applied":
        sort_column = Job.date_applied
    else:
        sort_column = Job.id
    if sort_order == "desc":
        sort_column = sort_column.desc()
    query = query.order_by(sort_column)
    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size)
    return query.all()

@router.get("/{job_id}", response_model=JobResponse)
def read_job(job: Job = Depends(get_job_or_404)):
    return job

@router.post("/", response_model=JobResponse)
def create_job( job: JobCreate, db: Session = Depends(get_db)):

    db_job = Job(
        company=job.company,
        job_desc=job.job_desc,
        date_applied=job.date_applied,
        status=job.status,
        location=job.location
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

@router.delete("/{job_id}")
def delete_job(db_job: Job = Depends(get_job_or_404), db: Session = Depends(get_db)):
    db.delete(db_job)
    db.commit()
    return {"message": "Job deleted successfully"}

@router.put("/{job_id}", response_model=JobResponse)
def update_job(
    job_update: JobUpdate,
    job: Job = Depends(get_job_or_404),
    db: Session = Depends(get_db)
):
    if job_update.company is not None:
        job.company = job_update.company

    if job_update.location is not None:
        job.location = job_update.location

    if job_update.job_desc is not None:
        job.job_desc = job_update.job_desc

    if job_update.date_applied is not None:
        job.date_applied = job_update.date_applied

    if job_update.status is not None:
        job.status = job_update.status

    db.commit()
    db.refresh(job)

    return job

