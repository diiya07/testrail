from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Message, Campaign
from app.schemas.schemas import MessageCreate, MessageOut

router = APIRouter(prefix="/api/campaigns/{campaign_id}/messages", tags=["Messages & Discussions"])

@router.get("/", response_model=List[MessageOut])
def get_messages(campaign_id: str, db: Session = Depends(get_db)):
    return db.query(Message).filter(Message.campaign_id == campaign_id).order_by(Message.created_at.asc()).all()

@router.post("/", response_model=MessageOut)
def post_message(campaign_id: str, req: MessageCreate, sender_name: str = "Developer", sender_email: str = "dev@example.com", is_developer: bool = True, db: Session = Depends(get_db)):
    msg = Message(
        campaign_id=campaign_id,
        sender_email=sender_email,
        sender_name=sender_name,
        is_developer=is_developer,
        recipient_email=req.recipient_email,
        content=req.content
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg
