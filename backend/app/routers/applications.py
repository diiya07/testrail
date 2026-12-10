from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Application, User
from app.schemas.schemas import ApplicationCreate, ApplicationOut

router = APIRouter(prefix="/api/applications", tags=["Applications"])

@router.get("/", response_model=List[ApplicationOut])
def get_applications(db: Session = Depends(get_db)):
    return db.query(Application).order_by(Application.created_at.desc()).all()

@router.post("/", response_model=ApplicationOut)
def create_application(req: ApplicationCreate, db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user:
        user = User(name="Developer", email="dev@example.com", hashed_password="pw", role="developer")
        db.add(user)
        db.commit()
        db.refresh(user)

    app = Application(
        owner_id=user.id,
        name=req.name,
        description=req.description,
        icon_url=req.icon_url,
        platform=req.platform,
        package_name=req.package_name,
        testing_url=req.testing_url
    )
    db.add(app)
    db.commit()
    db.refresh(app)
    return app

@router.get("/{app_id}", response_model=ApplicationOut)
def get_application(app_id: str, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == app_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app
