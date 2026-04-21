# backend/api/fertilizer_api.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, FertilizerHistory

router = APIRouter()

FERTILIZER_DB = {
    "paddy":     {"fertilizer": "NPK 120:60:60", "dosage": "Urea 260kg/ha · DAP 130kg/ha · MOP 100kg/ha · Apply in 3 split doses"},
    "rice":      {"fertilizer": "NPK 120:60:60", "dosage": "Urea 260kg/ha · DAP 130kg/ha · MOP 100kg/ha · Apply in 3 split doses"},
    "maize":     {"fertilizer": "NPK 150:75:75", "dosage": "Urea 326kg/ha · DAP 163kg/ha · MOP 125kg/ha"},
    "wheat":     {"fertilizer": "NPK 120:60:40", "dosage": "Urea 260kg/ha · DAP 130kg/ha · MOP 67kg/ha"},
    "cotton":    {"fertilizer": "NPK 150:75:75", "dosage": "Urea 326kg/ha · DAP 163kg/ha · MOP 125kg/ha · Zinc 25kg/ha"},
    "tomato":    {"fertilizer": "NPK 120:80:80", "dosage": "Urea 260kg/ha · DAP 174kg/ha · MOP 133kg/ha + Calcium"},
    "sunflower": {"fertilizer": "NPK 90:60:60",  "dosage": "Urea 196kg/ha · DAP 130kg/ha · MOP 100kg/ha"},
    "groundnut": {"fertilizer": "NPK 25:50:75",  "dosage": "Urea 54kg/ha · DAP 109kg/ha · MOP 125kg/ha · Gypsum 400kg/ha"},
    "sugarcane": {"fertilizer": "NPK 250:115:115","dosage": "Urea 543kg/ha in 4 splits · DAP 250kg/ha · MOP 192kg/ha"},
    "brinjal":   {"fertilizer": "NPK 100:50:50", "dosage": "Urea 217kg/ha · DAP 109kg/ha · MOP 83kg/ha"},
    "onion":     {"fertilizer": "NPK 100:50:50", "dosage": "Urea 217kg/ha · DAP 109kg/ha · Sulphur 20kg/ha"},
    "default":   {"fertilizer": "NPK 10:26:26",  "dosage": "2 bags per acre as basal · Urea top dress at 30 days"},
}


@router.get("/fertilizer/recommend")
def get_fertilizer(
    crop: str, soil: str = "Loamy",
    growth_stage: str = "Vegetative",
    area_acres: float = 1.0,
    user_id: str = "farmer1",
    db: Session = Depends(get_db)
):
    crop_key = crop.lower().strip()
    data = FERTILIZER_DB.get(crop_key, FERTILIZER_DB["default"])

    fertilizer = data["fertilizer"]
    dosage     = data["dosage"]
    cost       = round(area_acres * 4200)

    # ✅ Save to database
    record = FertilizerHistory(
        user_id=user_id,
        crop=crop,
        soil_type=soil,
        growth_stage=growth_stage,
        area_acres=area_acres,
        fertilizer=fertilizer,
        dosage=dosage,
    )
    db.add(record)
    db.commit()

    return {
        "fertilizer": fertilizer,
        "dosage": dosage,
        "estimated_cost": f"₹{cost:,}",
        "area_acres": area_acres,
        "crop": crop,
        "saved": True
    }