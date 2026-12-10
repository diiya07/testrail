import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Boolean, DateTime, ForeignKey, Text, Enum
from sqlalchemy.orm import relationship
from app.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String, nullable=False)
    role = Column(String, default="developer")  # developer | tester | admin
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    applications = relationship("Application", back_populates="owner", cascade="all, delete-orphan")
    campaigns = relationship("Campaign", back_populates="creator")
    community_profile = relationship("CommunityProfile", back_populates="user", uselist=False)

class Application(Base):
    __tablename__ = "applications"
    id = Column(String, primary_key=True, default=generate_uuid)
    owner_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    icon_url = Column(String, nullable=True)
    platform = Column(String, default="android")  # android | ios | web
    package_name = Column(String, nullable=False)  # e.g. com.example.app
    testing_url = Column(String, nullable=False)   # Google Play opt-in link
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="applications")
    campaigns = relationship("Campaign", back_populates="application", cascade="all, delete-orphan")

class Campaign(Base):
    __tablename__ = "campaigns"
    id = Column(String, primary_key=True, default=generate_uuid)
    application_id = Column(String, ForeignKey("applications.id"), nullable=False)
    creator_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    template_type = Column(String, default="google_play_closed")  # google_play_closed | custom
    target_testers = Column(Integer, default=20)
    duration_days = Column(Integer, default=14)
    start_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    end_date = Column(DateTime, nullable=True)
    instructions = Column(Text, nullable=True)
    status = Column(String, default="active")  # draft | recruiting | active | completed
    reminder_frequency = Column(String, default="daily")  # daily | alternate | custom
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    application = relationship("Application", back_populates="campaigns")
    creator = relationship("User", back_populates="campaigns")
    invitations = relationship("TesterInvitation", back_populates="campaign", cascade="all, delete-orphan")
    members = relationship("CampaignMember", back_populates="campaign", cascade="all, delete-orphan")
    issues = relationship("Issue", back_populates="campaign", cascade="all, delete-orphan")
    messages = relationship("Message", back_populates="campaign", cascade="all, delete-orphan")

class TesterInvitation(Base):
    __tablename__ = "tester_invitations"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, ForeignKey("campaigns.id"), nullable=False)
    email = Column(String, nullable=False, index=True)
    token = Column(String, unique=True, index=True, default=generate_uuid)
    display_name = Column(String, nullable=True)
    status = Column(String, default="pending")  # pending | accepted | declined | revoked
    invited_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    last_reminder_sent = Column(DateTime, nullable=True)

    campaign = relationship("Campaign", back_populates="invitations")
    member = relationship("CampaignMember", back_populates="invitation", uselist=False)

class CampaignMember(Base):
    __tablename__ = "campaign_members"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, ForeignKey("campaigns.id"), nullable=False)
    invitation_id = Column(String, ForeignKey("tester_invitations.id"), nullable=False)
    email = Column(String, nullable=False)
    joined_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    campaign = relationship("Campaign", back_populates="members")
    invitation = relationship("TesterInvitation", back_populates="member")
    checkins = relationship("CheckIn", back_populates="member", cascade="all, delete-orphan")

class CheckIn(Base):
    __tablename__ = "checkins"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_member_id = Column(String, ForeignKey("campaign_members.id"), nullable=False)
    checkin_date = Column(String, nullable=False)  # YYYY-MM-DD
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    member = relationship("CampaignMember", back_populates="checkins")

class Issue(Base):
    __tablename__ = "issues"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, ForeignKey("campaigns.id"), nullable=False)
    reporter_email = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    severity = Column(String, default="medium")  # low | medium | high | critical
    issue_type = Column(String, default="bug")   # bug | feedback | suggestion
    device_model = Column(String, nullable=True)
    os_version = Column(String, nullable=True)
    status = Column(String, default="new")       # new | investigating | resolved | closed
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    campaign = relationship("Campaign", back_populates="issues")

class Message(Base):
    __tablename__ = "messages"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, ForeignKey("campaigns.id"), nullable=False)
    sender_email = Column(String, nullable=False)
    sender_name = Column(String, nullable=False)
    is_developer = Column(Boolean, default=False)
    recipient_email = Column(String, nullable=True)  # Null if campaign-wide broadcast
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    campaign = relationship("Campaign", back_populates="messages")

class CommunityProfile(Base):
    __tablename__ = "community_profiles"
    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=True)
    display_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    devices = Column(String, default="Android 14")
    os_versions = Column(String, default="Android")
    is_available = Column(Boolean, default=True)
    test_for_test = Column(Boolean, default=True)  # Willing to mutual pledge
    bio = Column(Text, nullable=True)
    joined_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="community_profile")

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, nullable=True)
    action = Column(String, nullable=False)
    details = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
