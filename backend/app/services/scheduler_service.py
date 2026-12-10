import asyncio
from datetime import datetime, timezone
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.database import SessionLocal
from app.models.models import Campaign, CampaignMember, CheckIn
from app.services.email_service import get_email_service
from app.config import settings

scheduler = AsyncIOScheduler()

async def run_daily_checkin_reminders():
    print(f"[{datetime.now()}] Running automated daily check-in reminder job...")
    db = SessionLocal()
    try:
        today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        email_svc = get_email_service()
        
        active_campaigns = db.query(Campaign).filter(Campaign.status == "active").all()
        for campaign in active_campaigns:
            for member in campaign.members:
                # Check if member already checked in today
                has_checked_in = db.query(CheckIn).filter(
                    CheckIn.campaign_member_id == member.id,
                    CheckIn.checkin_date == today_str
                ).first()
                
                if not has_checked_in:
                    # Calculate day number
                    start_date = campaign.start_date.date()
                    current_date = datetime.now(timezone.utc).date()
                    day_num = max(1, (current_date - start_date).days + 1)
                    
                    portal_url = f"{settings.APP_BASE_URL}/portal/{member.invitation.token}"
                    await email_svc.send_reminder_email(
                        to_email=member.email,
                        portal_url=portal_url,
                        app_name=campaign.application.name,
                        day_number=day_num,
                        total_days=campaign.duration_days
                    )
    except Exception as e:
        print(f"Error during daily reminder job: {e}")
    finally:
        db.close()

def start_scheduler():
    # Schedule to trigger daily check-in reminders every morning at 09:00 UTC
    scheduler.add_job(run_daily_checkin_reminders, "cron", hour=9, minute=0, id="daily_reminders", replace_existing=True)
    scheduler.start()
    print("Background reminder scheduler started.")

def stop_scheduler():
    if scheduler.running:
        scheduler.shutdown()
        print("Background reminder scheduler stopped.")
