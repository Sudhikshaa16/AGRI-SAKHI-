# backend/api/history_api.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, CropHistory, FertilizerHistory, ChatHistory, ImageHistory

router = APIRouter()


@router.get("/history/crops")
def get_crop_history(user_id: str = "farmer1", db: Session = Depends(get_db)):
    records = db.query(CropHistory).filter(CropHistory.user_id == user_id).order_by(CropHistory.created_at.desc()).limit(50).all()
    return [{"id": r.id, "soil": r.soil_type, "season": r.season, "rainfall": r.rainfall,
             "temperature": r.temperature, "crop": r.recommended_crop,
             "confidence": r.confidence, "date": str(r.created_at)[:16]} for r in records]


@router.get("/history/fertilizer")
def get_fertilizer_history(user_id: str = "farmer1", db: Session = Depends(get_db)):
    records = db.query(FertilizerHistory).filter(FertilizerHistory.user_id == user_id).order_by(FertilizerHistory.created_at.desc()).limit(50).all()
    return [{"id": r.id, "crop": r.crop, "soil": r.soil_type, "stage": r.growth_stage,
             "area": r.area_acres, "fertilizer": r.fertilizer,
             "dosage": r.dosage, "date": str(r.created_at)[:16]} for r in records]


@router.get("/history/chat")
def get_chat_history(user_id: str = "farmer1", db: Session = Depends(get_db)):
    records = db.query(ChatHistory).filter(ChatHistory.user_id == user_id).order_by(ChatHistory.created_at.desc()).limit(100).all()
    return [{"id": r.id, "sender": r.sender, "message": r.message,
             "language": r.language, "date": str(r.created_at)[:16]} for r in records]


@router.get("/history/images")
def get_image_history(user_id: str = "farmer1", db: Session = Depends(get_db)):
    records = db.query(ImageHistory).filter(ImageHistory.user_id == user_id).order_by(ImageHistory.created_at.desc()).limit(30).all()
    return [{"id": r.id, "prompt": r.prompt, "type": r.image_type,
             "paths": r.image_paths, "date": str(r.created_at)[:16]} for r in records]


@router.delete("/history/clear")
def clear_history(user_id: str = "farmer1", db: Session = Depends(get_db)):
    db.query(ChatHistory).filter(ChatHistory.user_id == user_id).delete()
    db.commit()
    return {"message": "Chat history cleared"}