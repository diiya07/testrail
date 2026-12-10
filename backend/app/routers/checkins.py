from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, timezone, timedelta
from typing import Dict, Any, List
from app.database import get_db
from app.models.models import Campaign, CampaignMember, CheckIn

router = APIRouter(prefix="/api/campaigns/{campaign_id}/checkins", tags=["Check-ins & Streaks"])

@router.get("/matrix")
def get_campaign_checkin_matrix(campaign_id: str, db: Session = Depends(get_db)) -> Dict[str, Any]:
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        return {"days": [], "testers": []}

    # Generate 14 day headers (or duration_days)
    start_date = c.start_date.date()
    days = []
    for i in range(c.duration_days):
        d = start_date + timedelta(days=i)
        days.append({"day_number": i + 1, "date_str": d.strftime("%Y-%m-%d"), "label": f"Day {i+1}"})

    testers = []
    members = db.query(CampaignMember).filter(CampaignMember.campaign_id == campaign_id).all()
    for m in members:
        checkins = db.query(CheckIn).filter(CheckIn.campaign_member_id == m.id).all()
        checkin_dates = set([ck.checkin_date for ck in checkins])
        
        status_map = {}
        for d in days:
            status_map[d["date_str"]] = d["date_str"] in checkin_dates

        testers.append({
            "member_id": m.id,
            "email": m.email,
            "display_name": m.invitation.display_name if m.invitation else m.email.split("@")[0],
            "total_checkins": len(checkins),
            "checkin_map": status_map
        })

    return {"duration_days": c.duration_days, "days": days, "testers": testers}
