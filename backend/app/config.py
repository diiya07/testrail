import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "TestRail Platform"
    APP_BASE_URL: str = "http://localhost:5173"
    DATABASE_URL: str = "sqlite:///./testrail.db"
    SECRET_KEY: str = "testrail_super_secret_development_key_change_in_prod"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Email settings
    EMAIL_PROVIDER: str = "mock"  # mock | resend | brevo | smtp
    EMAIL_FROM_ADDRESS: str = "notifications@testrail.app"
    EMAIL_FROM_NAME: str = "TestRail Platform"
    
    RESEND_API_KEY: str = ""
    BREVO_API_KEY: str = ""
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_USE_TLS: bool = True
    
    CORS_ORIGINS: str = "http://localhost:5174,http://localhost:5173,http://localhost:3000,http://127.0.0.1:5174"

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    class Config:
        env_file = ".env"
        extra = "allow"

settings = Settings()
