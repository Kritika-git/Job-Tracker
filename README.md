# Job Tracker

A full-stack Job Application Tracking System built with FastAPI, PostgreSQL, and React. The application helps users manage job applications, track their progress through different hiring stages, and organize their job search efficiently.

## Features

* Create, update, delete, and view job applications
* Track application status (Applied, Interview, Offered, Rejected)
* Search and filter applications
* Pagination and sorting support
* PostgreSQL database integration
* RESTful API with FastAPI
* Responsive React frontend

## Tech Stack

**Frontend:** React, JavaScript, Axios

**Backend:** FastAPI, SQLAlchemy, PostgreSQL, Pydantic, Alembic

## Setup

### Backend

```bash
pip install -r requirements.txt
alembic upgrade head
fastapi dev main.py
```

### Frontend

```bash
npm install
npm run dev
```

## API Documentation

Swagger UI:

```text
http://localhost:8000/docs
```

## Future Improvements

* User Authentication
* Job Analytics Dashboard
* Email Notifications
* AI-powered Job Insights

## Author

Kritika Singh
