import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import httpx
from abc import ABC, abstractmethod
from app.config import settings

class EmailService(ABC):
    @abstractmethod
    async def send_invitation_email(self, to_email: str, invite_url: str, app_name: str, developer_name: str) -> bool:
        pass

    @abstractmethod
    async def send_reminder_email(self, to_email: str, portal_url: str, app_name: str, day_number: int, total_days: int) -> bool:
        pass

class MockConsoleEmailService(EmailService):
    async def send_invitation_email(self, to_email: str, invite_url: str, app_name: str, developer_name: str) -> bool:
        print(f"\n=== [MOCK EMAIL SERVICE: INVITATION] ===")
        print(f"To: {to_email}")
        print(f"Subject: You're invited to test {app_name} by {developer_name}")
        print(f"Testing Link: {invite_url}")
        print("=======================================\n")
        return True

    async def send_reminder_email(self, to_email: str, portal_url: str, app_name: str, day_number: int, total_days: int) -> bool:
        print(f"\n=== [MOCK EMAIL SERVICE: DAILY REMINDER] ===")
        print(f"To: {to_email}")
        print(f"Subject: Daily Check-in Reminder: {app_name} (Day {day_number} of {total_days})")
        print(f"Check in here: {portal_url}")
        print("============================================\n")
        return True

class ResendEmailService(EmailService):
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.api_url = "https://api.resend.com/emails"

    async def send_invitation_email(self, to_email: str, invite_url: str, app_name: str, developer_name: str) -> bool:
        if not self.api_key:
            return await MockConsoleEmailService().send_invitation_email(to_email, invite_url, app_name, developer_name)
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                self.api_url,
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={
                    "from": f"{settings.EMAIL_FROM_NAME} <{settings.EMAIL_FROM_ADDRESS}>",
                    "to": [to_email],
                    "subject": f"You're invited to test {app_name} on Google Play",
                    "html": f"<p>Hello!</p><p><b>{developer_name}</b> has invited you to test <b>{app_name}</b>.</p><p><a href='{invite_url}' style='padding:10px 18px;background:#6366f1;color:white;border-radius:6px;text-decoration:none;'>Join Testing Campaign</a></p>"
                }
            )
            return resp.status_code in (200, 201)

    async def send_reminder_email(self, to_email: str, portal_url: str, app_name: str, day_number: int, total_days: int) -> bool:
        if not self.api_key:
            return await MockConsoleEmailService().send_reminder_email(to_email, portal_url, app_name, day_number, total_days)
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                self.api_url,
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={
                    "from": f"{settings.EMAIL_FROM_NAME} <{settings.EMAIL_FROM_ADDRESS}>",
                    "to": [to_email],
                    "subject": f"Quick Check-in: {app_name} (Day {day_number}/{total_days})",
                    "html": f"<p>Hi there,</p><p>Please take 30 seconds to open <b>{app_name}</b> today and complete your check-in to keep your 14-day streak active.</p><p><a href='{portal_url}' style='padding:10px 18px;background:#10b981;color:white;border-radius:6px;text-decoration:none;'>1-Tap Daily Check-in</a></p>"
                }
            )
            return resp.status_code in (200, 201)

class BrevoEmailService(EmailService):
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.api_url = "https://api.brevo.com/v3/smtp/email"

    async def send_invitation_email(self, to_email: str, invite_url: str, app_name: str, developer_name: str) -> bool:
        if not self.api_key:
            return await MockConsoleEmailService().send_invitation_email(to_email, invite_url, app_name, developer_name)
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                self.api_url,
                headers={"api-key": self.api_key, "Content-Type": "application/json"},
                json={
                    "sender": {"name": settings.EMAIL_FROM_NAME, "email": settings.EMAIL_FROM_ADDRESS},
                    "to": [{"email": to_email}],
                    "subject": f"Invitation to test {app_name}",
                    "htmlContent": f"<p><b>{developer_name}</b> invited you to test <b>{app_name}</b>.</p><p><a href='{invite_url}'>Join Campaign</a></p>"
                }
            )
            return resp.status_code in (200, 201)

    async def send_reminder_email(self, to_email: str, portal_url: str, app_name: str, day_number: int, total_days: int) -> bool:
        if not self.api_key:
            return await MockConsoleEmailService().send_reminder_email(to_email, portal_url, app_name, day_number, total_days)
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                self.api_url,
                headers={"api-key": self.api_key, "Content-Type": "application/json"},
                json={
                    "sender": {"name": settings.EMAIL_FROM_NAME, "email": settings.EMAIL_FROM_ADDRESS},
                    "to": [{"email": to_email}],
                    "subject": f"Daily Check-in Reminder: {app_name} (Day {day_number}/{total_days})",
                    "htmlContent": f"<p>Open {app_name} today and tap to confirm: <a href='{portal_url}'>Check in Now</a></p>"
                }
            )
            return resp.status_code in (200, 201)

class SmtpEmailService(EmailService):
    async def send_invitation_email(self, to_email: str, invite_url: str, app_name: str, developer_name: str) -> bool:
        if not settings.SMTP_USER:
            return await MockConsoleEmailService().send_invitation_email(to_email, invite_url, app_name, developer_name)
        try:
            msg = MIMEMultipart()
            msg["From"] = f"{settings.EMAIL_FROM_NAME} <{settings.SMTP_USER}>"
            msg["To"] = to_email
            msg["Subject"] = f"You're invited to test {app_name}"
            body = f"Hello,\n\n{developer_name} invited you to test {app_name}.\nJoin here: {invite_url}\n\nThank you!"
            msg.attach(MIMEText(body, "plain"))
            with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
                if settings.SMTP_USE_TLS:
                    server.starttls()
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                server.send_message(msg)
            return True
        except Exception as e:
            print(f"SMTP Error: {e}")
            return False

    async def send_reminder_email(self, to_email: str, portal_url: str, app_name: str, day_number: int, total_days: int) -> bool:
        if not settings.SMTP_USER:
            return await MockConsoleEmailService().send_reminder_email(to_email, portal_url, app_name, day_number, total_days)
        try:
            msg = MIMEMultipart()
            msg["From"] = f"{settings.EMAIL_FROM_NAME} <{settings.SMTP_USER}>"
            msg["To"] = to_email
            msg["Subject"] = f"Daily Check-in: {app_name} (Day {day_number}/{total_days})"
            body = f"Hi,\n\nPlease open {app_name} today and complete your quick check-in:\n{portal_url}\n\nKeep up the streak!"
            msg.attach(MIMEText(body, "plain"))
            with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
                if settings.SMTP_USE_TLS:
                    server.starttls()
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                server.send_message(msg)
            return True
        except Exception as e:
            print(f"SMTP Error: {e}")
            return False

def get_email_service() -> EmailService:
    provider = settings.EMAIL_PROVIDER.lower()
    if provider == "resend":
        return ResendEmailService(settings.RESEND_API_KEY)
    elif provider == "brevo":
        return BrevoEmailService(settings.BREVO_API_KEY)
    elif provider == "smtp":
        return SmtpEmailService()
    return MockConsoleEmailService()
