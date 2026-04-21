# backend/database.py
# SQLite database — no extra server needed, file-based
# Tables: crop_history, fertilizer_history, chat_history, image_history

from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

DATABASE_URL = "sqlite:///./agrisakhi.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# ── TABLE 1: Crop Recommendations ──
class CropHistory(Base):
    __tablename__ = "crop_history"
    id          = Column(Integer, primary_key=True, index=True)
    user_id     = Column(String, default="farmer1")
    soil_type   = Column(String)
    season      = Column(String)
    rainfall    = Column(Float)
    temperature = Column(Float)
    nitrogen    = Column(Float, nullable=True)
    ph          = Column(Float, nullable=True)
    recommended_crop = Column(String)
    confidence  = Column(String, nullable=True)
    created_at  = Column(DateTime, default=datetime.utcnow)


# ── TABLE 2: Fertilizer Recommendations ──
class FertilizerHistory(Base):
    __tablename__ = "fertilizer_history"
    id           = Column(Integer, primary_key=True, index=True)
    user_id      = Column(String, default="farmer1")
    crop         = Column(String)
    soil_type    = Column(String)
    growth_stage = Column(String)
    area_acres   = Column(Float)
    fertilizer   = Column(String)
    dosage       = Column(Text, nullable=True)
    created_at   = Column(DateTime, default=datetime.utcnow)


# ── TABLE 3: Chat History ──
class ChatHistory(Base):
    __tablename__ = "chat_history"
    id         = Column(Integer, primary_key=True, index=True)
    user_id    = Column(String, default="farmer1")
    sender     = Column(String)   # "user" or "bot"
    message    = Column(Text)
    language   = Column(String, default="en")
    created_at = Column(DateTime, default=datetime.utcnow)


# ── TABLE 4: Image Generation History ──
class ImageHistory(Base):
    __tablename__ = "image_history"
    id          = Column(Integer, primary_key=True, index=True)
    user_id     = Column(String, default="farmer1")
    prompt      = Column(Text)
    image_type  = Column(String)   # single / growth_stages / disease_stages
    image_paths = Column(Text)     # JSON string of paths
    created_at  = Column(DateTime, default=datetime.utcnow)


# ── Create all tables ──
def init_db():
    Base.metadata.create_all(bind=engine)


# ── Dependency for FastAPI routes ──
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()