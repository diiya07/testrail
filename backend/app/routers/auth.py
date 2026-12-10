from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.models import User
from app.schemas.schemas import UserRegister, UserLogin, TokenResponse, UserOut
from app.services.token_service import hash_password, verify_password, create_access_token

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse)
def register(req: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == req.email.lower()).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists")
    
    user = User(
        name=req.name,
        email=req.email.lower(),
        hashed_password=hash_password(req.password),
        role="developer"
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token({"sub": user.id, "email": user.email})
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.post("/login", response_model=TokenResponse)
def login(req: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email.lower()).first()
    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user.id, "email": user.email})
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.get("/me", response_model=UserOut)
def get_current_user(user_id: str = None, db: Session = Depends(get_db)):
    # Helper to retrieve user or first developer for effortless local testing
    if user_id:
        user = db.query(User).filter(User.id == user_id).first()
        if user:
            return user
    user = db.query(User).first()
    if not user:
        # Create default demo developer if none exists
        user = User(
            name="Indie Developer",
            email="developer@example.com",
            hashed_password=hash_password("password123"),
            role="developer"
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
