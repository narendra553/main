"""Application configuration loaded from environment variables."""

import os
from urllib.parse import quote_plus
from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))


def build_database_uri() -> str:
    """Build SQLAlchemy database URI from DATABASE_URL or individual DB_* env vars."""
    explicit_uri = os.environ.get("DATABASE_URL", "").strip()
    if explicit_uri:
        if explicit_uri.startswith("postgres://"):
            explicit_uri = explicit_uri.replace("postgres://", "postgresql://", 1)
        return explicit_uri

    # Default to SQLite on cloud platforms (e.g. Render) when no MySQL host is configured
    if os.environ.get("RENDER") and not os.environ.get("DB_HOST"):
        return "sqlite:///community_health_portal.db"

    db_user = os.environ.get("DB_USER", "root")
    db_password = quote_plus(os.environ.get("DB_PASSWORD", ""))
    db_host = os.environ.get("DB_HOST", "localhost")
    db_port = os.environ.get("DB_PORT", "3306")
    db_name = os.environ.get("DB_NAME", "community_health_portal")

    return f"mysql+pymysql://{db_user}:{db_password}@{db_host}:{db_port}/{db_name}?charset=utf8mb4"


class Config:
    """Base Flask configuration."""

    SECRET_KEY = os.environ.get("SECRET_KEY") or os.urandom(32)
    SQLALCHEMY_DATABASE_URI = build_database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,
        "pool_recycle": 280,
    }
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    PERMANENT_SESSION_LIFETIME = 3600 * 4  # 4 hours
