from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config import settings
from app.database import engine, Base
from app.services.scheduler_service import start_scheduler, stop_scheduler
from app.routers import (
    auth, applications, campaigns, testers,
    invite, checkins, feedback, messages,
    community, reports
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create tables automatically & start reminder engine
    Base.metadata.create_all(bind=engine)
    start_scheduler()
    yield
    # Shutdown: stop scheduler gracefully
    stop_scheduler()

app = FastAPI(
    title="TestRail Platform API",
    description="Community-driven tester management platform for Google Play closed testing and indie beta campaigns",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permits local Vite PWA dev and deployed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(auth.router)
app.include_router(applications.router)
app.include_router(campaigns.router)
app.include_router(testers.router)
app.include_router(invite.router)
app.include_router(checkins.router)
app.include_router(feedback.router)
app.include_router(messages.router)
app.include_router(community.router)
app.include_router(reports.router)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "TestRail Platform API",
        "version": "1.0.0",
        "scheduler_active": True
    }
