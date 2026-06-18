from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Job


def get_job_or_404(
    job_id: int,
    db: Session = Depends(get_db)
) -> Job:
    job = (
        db.query(Job)
        .filter(Job.id == job_id)
        .first()
    )

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    return job