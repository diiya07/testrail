from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

# --- Auth Schemas ---
class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: str
    name: str
    email: str
    role: str
    created_at: datetime
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# --- Application Schemas ---
class ApplicationCreate(BaseModel):
    name: str
    description: Optional[str] = None
    icon_url: Optional[str] = None
    platform: str = "android"
    package_name: str
    testing_url: str

class ApplicationOut(BaseModel):
    id: str
    owner_id: str
    name: str
    description: Optional[str] = None
    icon_url: Optional[str] = None
    platform: str
    package_name: str
    testing_url: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Campaign Schemas ---
class CampaignCreate(BaseModel):
    application_id: str
    name: str
    template_type: str = "google_play_closed"
    target_testers: int = 20
    duration_days: int = 14
    instructions: Optional[str] = None
    reminder_frequency: str = "daily"

class CampaignOut(BaseModel):
    id: str
    application_id: str
    creator_id: str
    name: str
    template_type: str
    target_testers: int
    duration_days: int
    start_date: datetime
    end_date: Optional[datetime]
    instructions: Optional[str]
    status: str
    reminder_frequency: str
    created_at: datetime
    application: Optional[ApplicationOut] = None
    total_invitations: Optional[int] = 0
    accepted_testers: Optional[int] = 0
    checkins_today: Optional[int] = 0
    class Config:
        from_attributes = True

# --- Tester Invitation Schemas ---
class TesterInviteSingle(BaseModel):
    email: EmailStr
    display_name: Optional[str] = None

class TesterInviteBulk(BaseModel):
    emails_text: str  # comma, newline or space separated

class TesterInvitationOut(BaseModel):
    id: str
    campaign_id: str
    email: str
    token: str
    display_name: Optional[str]
    status: str
    invited_at: datetime
    last_reminder_sent: Optional[datetime]
    streak_count: Optional[int] = 0
    checked_in_today: Optional[bool] = False
    class Config:
        from_attributes = True

# --- Public Token / Frictionless Tester Portal Schemas ---
class InviteVerificationOut(BaseModel):
    token: str
    email: str
    status: str
    campaign_id: str
    campaign_name: str
    app_name: str
    app_icon: Optional[str]
    platform: str
    package_name: str
    testing_url: str
    instructions: Optional[str]
    duration_days: int
    target_testers: int
    has_accepted: bool
    checked_in_today: bool
    streak_count: int
    total_checkins: int

class CheckInCreate(BaseModel):
    note: Optional[str] = None

class CheckInOut(BaseModel):
    id: str
    checkin_date: str
    note: Optional[str]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Feedback & Issue Schemas ---
class IssueCreate(BaseModel):
    title: str
    description: str
    severity: str = "medium"  # low, medium, high, critical
    issue_type: str = "bug"   # bug, feedback, suggestion
    device_model: Optional[str] = None
    os_version: Optional[str] = None

class IssueOut(BaseModel):
    id: str
    campaign_id: str
    reporter_email: str
    title: str
    description: str
    severity: str
    issue_type: str
    device_model: Optional[str]
    os_version: Optional[str]
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Message Schemas ---
class MessageCreate(BaseModel):
    content: str
    recipient_email: Optional[str] = None  # None for campaign discussion

class MessageOut(BaseModel):
    id: str
    campaign_id: str
    sender_email: str
    sender_name: str
    is_developer: bool
    recipient_email: Optional[str]
    content: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Community Schemas ---
class CommunityProfileCreate(BaseModel):
    display_name: str
    email: EmailStr
    devices: str
    os_versions: str
    bio: Optional[str] = None
    test_for_test: bool = True

class CommunityProfileOut(BaseModel):
    id: str
    display_name: str
    email: str
    devices: str
    os_versions: str
    is_available: bool
    test_for_test: bool
    bio: Optional[str]
    joined_at: datetime
    class Config:
        from_attributes = True

# --- Google Play Compliance Export Schema ---
class ComplianceReportOut(BaseModel):
    campaign_name: str
    app_name: str
    package_name: str
    platform: str
    target_testers: int
    total_joined_testers: int
    duration_days: int
    start_date: str
    end_date: Optional[str]
    daily_participation_matrix: List[Dict[str, Any]]
    feedback_summary: List[Dict[str, Any]]
    authenticity_statement: str
