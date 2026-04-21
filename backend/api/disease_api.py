from fastapi import APIRouter, UploadFile, File
from PIL import Image
import random

router = APIRouter(prefix="/disease")


@router.post("/predict")
async def detect_disease(file: UploadFile = File(...)):

    image = Image.open(file.file)

    diseases = [
        "Leaf Blight",
        "Powdery Mildew",
        "Healthy Plant",
        "Bacterial Spot"
    ]

    result = random.choice(diseases)

    return {"disease": result}