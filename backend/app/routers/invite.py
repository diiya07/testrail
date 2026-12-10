from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timezone
from app.database import get_db
from app.models.models import TesterInvitation, CampaignMember, CheckIn, Issue
from app.schemas.schemas import InviteVerificationOut, CheckInCreate, CheckInOut, IssueCreate, IssueOut

router = APIRouter(prefix="/api/invite", tags=["Frictionless Tester Portal"])

@router.get("/{token}", response_model=InviteVerificationOut)
def verify_invitation_token(token: str, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(TesterInvitation.token == token).first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invalid or expired invitation link")

    c = inv.campaign
    app = c.application
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    has_accepted = inv.status == "accepted"
    streak_count = 0
    total_checkins = 0
    checked_in_today = False

    if inv.member:
        checkins = db.query(CheckIn).filter(CheckIn.campaign_member_id == inv.member.id).all()
        total_checkins = len(checkins)
        streak_count = total_checkins
        checked_in_today = any(ck.checkin_date == today_str for ck in checkins)

    return InviteVerificationOut(
        token=token,
        email=inv.email,
        status=inv.status,
        campaign_id=c.id,
        campaign_name=c.name,
        app_name=app.name,
        app_icon=app.icon_url,
        platform=app.platform,
        package_name=app.package_name,
        testing_url=app.testing_url,
        instructions=c.instructions,
        duration_days=c.duration_days,
        target_testers=c.target_testers,
        has_accepted=has_accepted,
        checked_in_today=checked_in_today,
        streak_count=streak_count,
        total_checkins=total_checkins
    )

@router.post("/{token}/accept")
def accept_invitation(token: str, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(TesterInvitation.token == token).first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invitation not found")

    if inv.status != "accepted":
        inv.status = "accepted"
        # Create campaign member
        member = CampaignMember(
            campaign_id=inv.campaign_id,
            invitation_id=inv.id,
            email=inv.email
        )
        db.add(member)
        db.commit()

    return {"message": "Participation confirmed! You are now part of the testing campaign.", "status": "accepted"}

@router.post("/{token}/checkin", response_model=CheckInOut)
def record_daily_checkin(token: str, req: CheckInCreate, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(TesterInvitation.token == token).first()
    if not inv or not inv.member:
        raise HTTPException(status_code=400, detail="Please accept the invitation first before checking in")

    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    existing = db.query(CheckIn).filter(
        CheckIn.campaign_member_id == inv.member.id,
        CheckIn.checkin_date == today_str
    ).first()
    if existing:
        return existing

    checkin = CheckIn(
        campaign_member_id=inv.member.id,
        checkin_date=today_str,
        note=req.note
    )
    db.add(checkin)
    db.commit()
    db.refresh(checkin)
    return checkin

@router.post("/{token}/feedback", response_model=IssueOut)
def submit_feedback_via_token(token: str, req: IssueCreate, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(TesterInvitation.token == token).first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invalid token")

    issue = Issue(
        campaign_id=inv.campaign_id,
        reporter_email=inv.email,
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
