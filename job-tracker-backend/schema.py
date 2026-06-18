from pydantic import BaseModel, ConfigDict, Field
from enum import Enum
from datetime import date

class JobStatus(str, Enum):
    applied = "applied"
    interview = "interview"
    rejected = "rejected"
    offered = "offered"

class JobCreate(BaseModel):
    company: str = Field(..., min_length=1, max_length=100)
    location: str | None = Field(None, min_length=1, max_length=100)
    job_desc: str = Field(..., min_length=4, max_length=200)
    date_applied: date |None = None
    status: JobStatus = JobStatus.applied

class JobUpdate(BaseModel):
    company: str | None  = Field(None, min_length=1, max_length=100)
    location: str | None = Field(None, min_length=1, max_length=100)
    job_desc: str | None = Field(None, min_length=4, max_length=200)
    date_applied: date | None = None
    status: JobStatus | None = None

class JobResponse(BaseModel):
    id: int
    company: str
    location: str | None
    job_desc: str
    date_applied: date| None = None
    status: JobStatus
    model_config = ConfigDict(from_attributes=True)