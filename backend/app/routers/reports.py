from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from datetime import datetime, timezone
import io
import csv
from app.database import get_db
from app.models.models import Campaign, CampaignMember, CheckIn, Issue
from app.schemas.schemas import ComplianceReportOut

router = APIRouter(prefix="/api/campaigns/{campaign_id}/report", tags=["Compliance & Audit Reports"])

@router.get("/", response_model=ComplianceReportOut)
def get_compliance_report(campaign_id: str, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")

    members = db.query(CampaignMember).filter(CampaignMember.campaign_id == campaign_id).all()
    matrix = []
    for m in members:
        checkins = db.query(CheckIn).filter(CheckIn.campaign_member_id == m.id).all()
        matrix.append({
            "tester_id": m.id,
            "display_name": m.invitation.display_name if m.invitation else "Tester",
            "joined_at": m.joined_at.strftime("%Y-%m-%d"),
            "total_checkin_days": len(checkins),
            "checkin_dates": [ck.checkin_date for ck in checkins]
        })

    issues = db.query(Issue).filter(Issue.campaign_id == campaign_id).all()
    feedback_summary = [
        {"title": i.title, "type": i.issue_type, "severity": i.severity, "device": f"{i.device_model or 'Unknown'} ({i.os_version or 'Android'})", "status": i.status, "date": i.created_at.strftime("%Y-%m-%d")}
        for i in issues
    ]

    return ComplianceReportOut(
        campaign_name=c.name,
        app_name=c.application.name,
        package_name=c.application.package_name,
        platform=c.application.platform,
        target_testers=c.target_testers,
        total_joined_testers=len(members),
        duration_days=c.duration_days,
        start_date=c.start_date.strftime("%Y-%m-%d"),
        end_date=c.end_date.strftime("%Y-%m-%d") if c.end_date else None,
        daily_participation_matrix=matrix,
        feedback_summary=feedback_summary,
        authenticity_statement="All testing records documented in this audit report represent self-reported human check-ins collected via direct cryptographic invitation tokens. No automated synthetic usage was generated."
    )

@router.get("/csv")
def download_compliance_csv(campaign_id: str, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["TestRail - Google Play Closed Testing Compliance Audit Log"])
    writer.writerow(["Campaign", c.name])
    writer.writerow(["App Name", c.application.name])
    writer.writerow(["Package Name", c.application.package_name])
    writer.writerow(["Testing Duration (Days)", c.duration_days])
    writer.writerow([])
    writer.writerow(["Tester Identifier", "Joined Date", "Total Check-in Days", "Check-in Dates"])

    members = db.query(CampaignMember).filter(CampaignMember.campaign_id == campaign_id).all()
    for m in members:
        checkins = db.query(CheckIn).filter(CheckIn.campaign_member_id == m.id).all()
        dates_joined = "; ".join([ck.checkin_date for ck in checkins])
        writer.writerow([m.id[:8] + "...", m.joined_at.strftime("%Y-%m-%d"), len(checkins), dates_joined])

    output.seek(0)
    return Response(
        content=output.getvalue(),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=compliance_audit_{c.id[:8]}.csv"}
    )
