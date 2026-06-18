from sqlalchemy import Column, Integer, String, Date, Enum
from database import Base
from sqlalchemy import ForeignKey
from sqlalchemy.orm import relationship


class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, index=True, nullable=False)
    job_desc = Column(String, nullable=False)
    date_applied = Column(Date)
    status = Column(String, nullable=False)
    location = Column(String, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    user = relationship("User", back_populates="jobs")

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    username = Column(String, unique=True, nullable=False, index=True)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)
    jobs = relationship("Job", back_populates="user")