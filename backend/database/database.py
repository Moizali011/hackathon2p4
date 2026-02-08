from sqlmodel import create_engine, Session
from core.config import settings
from typing import Generator

# Create database engine
if "sqlite" in settings.DATABASE_URL.lower():
    # SQLite-specific settings
    engine = create_engine(
        settings.DATABASE_URL,
        echo=True,  # Set to False in production
        connect_args={"check_same_thread": False}  # Needed for SQLite
    )
else:
    # PostgreSQL-specific settings
    engine = create_engine(
        settings.DATABASE_URL,
        echo=True,  # Set to False in production
    )

def get_session() -> Generator[Session, None, None]:
    """Get database session for dependency injection."""
    with Session(engine) as session:
        yield session