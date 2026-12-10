import re
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timezone
from app.database import get_db
from app.models.models import Campaign, TesterInvitation, CampaignMember, CheckIn
from app.schemas.schemas import TesterInviteSingle, TesterInviteBulk, TesterInvitationOut
from app.services.token_service import generate_invitation_token
from app.services.email_service import get_email_service
from app.config import settings

router = APIRouter(prefix="/api/campaigns/{campaign_id}/testers", tags=["Tester Management"])

@router.get("/", response_model=List[TesterInvitationOut])
def get_testers(campaign_id: str, db: Session = Depends(get_db)):
    invites = db.query(TesterInvitation).filter(TesterInvitation.campaign_id == campaign_id).all()
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    
    out = []
    for inv in invites:
        item = TesterInvitationOut.model_validate(inv)
        if inv.member:
            checkins = db.query(CheckIn).filter(CheckIn.campaign_member_id == inv.member.id).all()
            item.streak_count = len(checkins)
            item.checked_in_today = any(c.checkin_date == today_str for c in checkins)
        out.append(item)
    return out

@router.post("/single", response_model=TesterInvitationOut)
async def invite_single_tester(campaign_id: str, req: TesterInviteSingle, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")

    email = req.email.lower().strip()
    existing = db.query(TesterInvitation).filter(
        TesterInvitation.campaign_id == campaign_id,
        TesterInvitation.email == email
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Tester has already been invited to this campaign")

    token = generate_invitation_token()
    invite = TesterInvitation(
        campaign_id=campaign_id,
        email=email,
        token=token,
        display_name=req.display_name or email.split("@")[0],
        status="pending"
    )
    db.add(invite)
    db.commit()
    db.refresh(invite)

    # Dispatch email
    invite_url = f"{settings.APP_BASE_URL}/join/{token}"
    email_svc = get_email_service()
    await email_svc.send_invitation_email(
        to_email=email,
        invite_url=invite_url,
        app_name=c.application.name,
        developer_name=c.creator.name if c.creator else "Developer"
    )

    return TesterInvitationOut.model_validate(invite)

@router.post("/bulk")
async def invite_bulk_testers(campaign_id: str, req: TesterInviteBulk, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")

    # Extract all emails using regex
    raw_emails = re.findall(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+", req.emails_text)
    unique_emails = list(set([e.lower().strip() for e in raw_emails]))

    email_svc = get_email_service()
    added_count = 0
    skipped_count = 0

    for email in unique_emails:
        existing = db.query(TesterInvitation).filter(
            TesterInvitation.campaign_id == campaign_id,
            TesterInvitation.email == email
        ).first()
        if existing:
            skipped_count += 1
            continue

        token = generate_invitation_token()
        invite = TesterInvitation(
            campaign_id=campaign_id,
            email=email,
            token=token,
            display_name=email.split("@")[0],
            status="pending"
        )
        db.add(invite)
        added_count += 1

        # Dispatch async email
        invite_url = f"{settings.APP_BASE_URL}/join/{token}"
        await email_svc.send_invitation_email(
            to_email=email,
            invite_url=invite_url,
            app_name=c.application.name,
            developer_name=c.creator.name if c.creator else "Developer"
        )

    db.commit()
    return {"added": added_count, "skipped": skipped_count, "total_found": len(unique_emails)}

@router.post("/{invitation_id}/resend")
async def resend_invitation(campaign_id: str, invitation_id: str, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(
        TesterInvitation.id == invitation_id,
        TesterInvitation.campaign_id == campaign_id
    ).first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invitation not found")

    c = inv.campaign
    invite_url = f"{settings.APP_BASE_URL}/join/{inv.token}"
    email_svc = get_email_service()
    await email_svc.send_invitation_email(
        to_email=inv.email,
        invite_url=invite_url,
        app_name=c.application.name,
        developer_name=c.creator.name if c.creator else "Developer"
    )
    inv.last_reminder_sent = datetime.now(timezone.utc)
    db.commit()
    return {"message": f"Invitation resent to {inv.email}"}

@router.delete("/{invitation_id}")
def revoke_invitation(campaign_id: str, invitation_id: str, db: Session = Depends(get_db)):
    inv = db.query(TesterInvitation).filter(
        TesterInvitation.id == invitation_id,
        TesterInvitation.campaign_id == campaign_id
    ).first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invitation not found")

    db.delete(inv)
    db.commit()
    return {"message": "Invitation revoked"}
