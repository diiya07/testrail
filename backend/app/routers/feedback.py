from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Issue, Campaign
from app.schemas.schemas import IssueCreate, IssueOut

router = APIRouter(prefix="/api/campaigns/{campaign_id}/feedback", tags=["Feedback & Issues"])

@router.get("/", response_model=List[IssueOut])
def get_feedback(campaign_id: str, db: Session = Depends(get_db)):
    return db.query(Issue).filter(Issue.campaign_id == campaign_id).order_by(Issue.created_at.desc()).all()

@router.post("/", response_model=IssueOut)
def create_feedback(campaign_id: str, req: IssueCreate, reporter_email: str = "tester@example.com", db: Session = Depends(get_db)):
    issue = Issue(
        campaign_id=campaign_id,
        reporter_email=reporter_email,
        title=req.title,
        description=req.description,
        severity=req.severity,
        issue_type=req.issue_type,
        device_model=req.device_model,
        os_version=req.os_version,
        status="new"
    )
    db.add(issue)
    db.commit()
    db.refresh(issue)
    return issue

@router.patch("/{issue_id}/status")
def update_issue_status(campaign_id: str, issue_id: str, status: str, db: Session = Depends(get_db)):
    issue = db.query(Issue).filter(Issue.id == issue_id, Issue.campaign_id == campaign_id).first()
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    issue.status = status
    db.commit()
    return {"message": f"Status updated to {status}"}
