from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timezone
from app.database import get_db
from app.models.models import Campaign, Application, User, TesterInvitation, CampaignMember, CheckIn
from app.schemas.schemas import CampaignCreate, CampaignOut

router = APIRouter(prefix="/api/campaigns", tags=["Campaigns"])

@router.get("/", response_model=List[CampaignOut])
def get_campaigns(db: Session = Depends(get_db)):
    campaigns = db.query(Campaign).order_by(Campaign.created_at.desc()).all()
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    out = []
    for c in campaigns:
        total_invites = db.query(TesterInvitation).filter(TesterInvitation.campaign_id == c.id).count()
        accepted = db.query(CampaignMember).filter(CampaignMember.campaign_id == c.id).count()
        
        # Checkins today across campaign members
        checkins_count = db.query(CheckIn).join(CampaignMember).filter(
            CampaignMember.campaign_id == c.id,
            CheckIn.checkin_date == today_str
        ).count()

        item = CampaignOut.model_validate(c)
        item.total_invitations = total_invites
        item.accepted_testers = accepted
        item.checkins_today = checkins_count
        out.append(item)
    return out

@router.post("/", response_model=CampaignOut)
def create_campaign(req: CampaignCreate, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == req.application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    
    user = db.query(User).first()
    campaign = Campaign(
        application_id=req.application_id,
        creator_id=user.id if user else "dev",
        name=req.name,
        template_type=req.template_type,
        target_testers=req.target_testers,
        duration_days=req.duration_days,
        instructions=req.instructions,
        reminder_frequency=req.reminder_frequency,
        status="active"
    )
    db.add(campaign)
    db.commit()
    db.refresh(campaign)
    
    item = CampaignOut.model_validate(campaign)
    item.total_invitations = 0
    item.accepted_testers = 0
    item.checkins_today = 0
    return item

@router.get("/{campaign_id}", response_model=CampaignOut)
def get_campaign(campaign_id: str, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    total_invites = db.query(TesterInvitation).filter(TesterInvitation.campaign_id == c.id).count()
    accepted = db.query(CampaignMember).filter(CampaignMember.campaign_id == c.id).count()
    checkins_count = db.query(CheckIn).join(CampaignMember).filter(
        CampaignMember.campaign_id == c.id,
        CheckIn.checkin_date == today_str
    ).count()

    item = CampaignOut.model_validate(c)
    item.total_invitations = total_invites
    item.accepted_testers = accepted
    item.checkins_today = checkins_count
    return item
