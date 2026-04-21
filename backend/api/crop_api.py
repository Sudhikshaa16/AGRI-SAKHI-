# backend/api/crop_api.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, CropHistory

router = APIRouter()

CROP_RULES = {
    ("sandy",  "summer"): ("Groundnut",  "92%"),
    ("sandy",  "kharif"): ("Maize",      "88%"),
    ("sandy",  "rabi"):   ("Sunflower",  "90%"),
    ("black",  "kharif"): ("Cotton",     "95%"),
    ("black",  "rabi"):   ("Wheat",      "91%"),
    ("black",  "summer"): ("Sunflower",  "89%"),
    ("red",    "kharif"): ("Groundnut",  "87%"),
    ("red",    "rabi"):   ("Ragi",       "85%"),
    ("red",    "summer"): ("Watermelon", "82%"),
    ("clay",   "kharif"): ("Paddy",      "94%"),
    ("clay",   "rabi"):   ("Wheat",      "90%"),
    ("loamy",  "kharif"): ("Tomato",     "93%"),
    ("loamy",  "rabi"):   ("Potato",     "91%"),
    ("loamy",  "summer"): ("Cucumber",   "88%"),
}

def recommend_crop(soil: str, season: str, rainfall: float, temperature: float):
    soil_lower   = soil.lower()
    season_lower = season.lower()
    soil_key = next((k for k in ["sandy","black","red","clay","loamy"] if k in soil_lower), "loamy")
    season_key = next((k for k in ["kharif","rabi","summer"] if k in season_lower), "kharif")
    crop, confidence = CROP_RULES.get((soil_key, season_key), ("Sunflower", "80%"))

    # Adjust based on rainfall
    if rainfall and float(rainfall) > 1000:
        if soil_key in ["clay", "loamy"]:
            crop, confidence = "Paddy", "96%"
    if temperature and float(temperature) > 35:
        crop, confidence = "Groundnut", "85%"

    return crop, confidence


@router.get("/crop/recommend")
def get_crop_recommendation(
    soil: str, season: str = "Kharif",
    rainfall: float = 800, temperature: float = 30,
    nitrogen: float = None, ph: float = None,
    user_id: str = "farmer1",
    db: Session = Depends(get_db)
):
    crop, confidence = recommend_crop(soil, season, rainfall, temperature)

    # ✅ Save to database
    record = CropHistory(
        user_id=user_id,
        soil_type=soil,
        season=season,
        rainfall=rainfall,
        temperature=temperature,
        nitrogen=nitrogen,
        ph=ph,
        recommended_crop=crop,
        confidence=confidence,
    )
    db.add(record)
    db.commit()

    return {
        "recommended_crop": crop,
        "confidence": confidence,
        "duration": "90–120 days",
        "yield": "1.5–2.5 tonnes/acre",
        "soil": soil,
        "season": season,
        "saved": True
    }