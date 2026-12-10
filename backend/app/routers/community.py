from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.models import CommunityProfile
from app.schemas.schemas import CommunityProfileCreate, CommunityProfileOut

router = APIRouter(prefix="/api/community", tags=["Community Tester Directory"])

@router.get("/testers", response_model=List[CommunityProfileOut])
def get_community_testers(device_filter: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(CommunityProfile).filter(CommunityProfile.is_available == True)
    if device_filter:
        query = query.filter(CommunityProfile.devices.ilike(f"%{device_filter}%"))
    testers = query.order_by(CommunityProfile.joined_at.desc()).all()
    
    # Pre-populate sample indie testers if empty for instant rich UX
    if not testers:
        sample_testers = [
            CommunityProfile(display_name="Alex R.", email="alex.r.tester@gmail.com", devices="Google Pixel 8, Samsung S23", os_versions="Android 14, Android 13", bio="Android indie dev. Happy to test for test!", test_for_test=True),
            CommunityProfile(display_name="Elena V.", email="elena.testing.hub@gmail.com", devices="Samsung Galaxy Tab S9, OnePlus 11", os_versions="Android 14", bio="Tablet & phone tester. Reliable daily check-ins.", test_for_test=True),
            CommunityProfile(display_name="Priya M.", email="priya.testersquad@gmail.com", devices="Xiaomi 13 Pro, Moto G84", os_versions="Android 13, Android 12", bio="Testing enthusiast. Looking for closed testing partners.", test_for_test=True),
            CommunityProfile(display_name="Liam K.", email="liam.k.beta@gmail.com", devices="Pixel 7a, Nothing Phone (2)", os_versions="Android 14", bio="Active indie developer. Will test your app daily for 14 days.", test_for_test=True),
        ]
        db.add_all(sample_testers)
        db.commit()
        testers = sample_testers
    return testers

@router.post("/testers", response_model=CommunityProfileOut)
def join_community_directory(req: CommunityProfileCreate, db: Session = Depends(get_db)):
    profile = db.query(CommunityProfile).filter(CommunityProfile.email == req.email.lower()).first()
    if profile:
        profile.display_name = req.display_name
        profile.devices = req.devices
        profile.os_versions = req.os_versions
        profile.bio = req.bio
        profile.test_for_test = req.test_for_test
        profile.is_available = True
    else:
        profile = CommunityProfile(
            display_name=req.display_name,
            email=req.email.lower(),
            devices=req.devices,
            os_versions=req.os_versions,
            bio=req.bio,
            test_for_test=req.test_for_test,
            is_available=True
        )
        db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile
