


# backend/api/imagegen_api.py
from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db, ImageHistory
import requests, base64, uuid, os, json

router = APIRouter()

# ✅ Your Stability AI key
import os
API_KEY = os.getenv("STABILITY_API_KEY")
SAVE_DIR = "generated_images"
os.makedirs(SAVE_DIR, exist_ok=True)


class ImageRequest(BaseModel):
    prompt: str
    user_id: str = "farmer1"


# ── Per-crop growth stage prompts (each stage = one precise image) ──
GROWTH_STAGES = {
    "rice": {
        "label": "Rice (Paddy)",
        "stages": [
            {"name": "Seed Soaking",      "day": "Day 1–3",     "hint": "Soak seeds 24hrs. Sow 25kg/ha in nursery. Keep flooded 2–3cm.", "prompt": "rice paddy seeds soaking in water bowl with tiny white sprout emerging, macro photography, realistic, white background"},
            {"name": "Seedling",          "day": "Day 10–20",   "hint": "Apply urea 25kg/ha. Maintain water level. Watch for blast.", "prompt": "rice paddy seedlings 15cm tall green shoots growing in flooded nursery field India, realistic agricultural photo"},
            {"name": "Transplanting",     "day": "Day 21–25",   "hint": "Transplant 2–3 seedlings/hill. Spacing 20x15cm. Drain 3 days.", "prompt": "Indian farmer hands transplanting rice seedlings in flooded paddy field rows, realistic photo"},
            {"name": "Tillering",         "day": "Day 30–60",   "hint": "Apply urea split dose. Maintain 5cm water. Weed at 20 and 40 days.", "prompt": "rice paddy tillering stage multiple green stems from base lush flooded paddy field, realistic agricultural photo"},
            {"name": "Panicle Formation", "day": "Day 75–85",   "hint": "Do not drain water. Apply potash. Spray fungicide for blast.", "prompt": "rice paddy panicle grain head emerging from green stem flooded paddy field, realistic close up photo"},
            {"name": "Harvest",           "day": "Day 110–130", "hint": "Drain field 10 days before harvest. Yield: 4–6 tonnes/ha.", "prompt": "golden ripe rice paddy field harvest, farmer with sickle cutting rice, Tamil Nadu India, realistic photo"},
        ]
    },
    "tomato": {
        "label": "Tomato",
        "stages": [
            {"name": "Seed in Nursery",   "day": "Day 1–7",    "hint": "Sow 0.5cm deep in nursery tray. Keep at 25–30°C.", "prompt": "tomato seeds germinating in nursery tray dark moist soil tiny sprouts emerging, macro realistic photo"},
            {"name": "Seedling",          "day": "Day 7–21",   "hint": "Water twice daily. Thin to 5cm apart. Apply diluted NPK.", "prompt": "small tomato seedling 10cm tall with two green leaves in nursery tray, realistic close up photo"},
            {"name": "Transplanting",     "day": "Day 21–30",  "hint": "Transplant at 21 days. Spacing 60x45cm. Stake plants.", "prompt": "young tomato plant transplanted in farm field with wooden stake support 25cm tall, realistic agricultural photo"},
            {"name": "Vegetative Growth", "day": "Day 30–45",  "hint": "Apply DAP basal dose. Remove suckers weekly.", "prompt": "tomato plant vegetative stage 60cm tall bushy healthy green leaves farm field rows, realistic photo"},
            {"name": "Flowering",         "day": "Day 45–60",  "hint": "Spray calcium at flowering. Watch for leaf curl virus.", "prompt": "tomato plant with bright yellow flowers blooming multiple flower clusters healthy plant, realistic close up photo"},
            {"name": "Fruit Development", "day": "Day 60–80",  "hint": "Drip irrigate. Apply micronutrients. Spray Mancozeb.", "prompt": "tomato plant with green developing tomatoes on vine growing in farm field, realistic close up photo"},
            {"name": "Ripe Harvest",      "day": "Day 80–90",  "hint": "Harvest at 70% red. Yield: 25–35 tonnes/ha.", "prompt": "ripe red tomatoes on vine ready for harvest farm field, farmer picking tomatoes India, realistic photo"},
        ]
    },
    "maize": {
        "label": "Maize (Corn)",
        "stages": [
            {"name": "Seed Sowing",  "day": "Day 1",      "hint": "Sow 2 seeds/hill 5cm deep. Spacing 60x25cm.", "prompt": "maize corn seeds planted in farm soil furrow close up realistic agricultural photo"},
            {"name": "Germination",  "day": "Day 5–7",    "hint": "Thin to 1 plant/hill at 10 days. Apply starter fertilizer.", "prompt": "maize corn seedling emerging from soil small green shoot 8cm tall, realistic macro photo"},
            {"name": "Vegetative",   "day": "Day 20–40",  "hint": "Apply urea 1st split at 25 days. Earth up.", "prompt": "maize corn plant vegetative stage 60cm tall green leaves farm field rows India, realistic photo"},
            {"name": "Tasseling",    "day": "Day 55–65",  "hint": "Critical water stage — irrigate daily. Apply 2nd urea.", "prompt": "maize corn plant tasseling stage male flower tassel at top tall plant farm field, realistic photo"},
            {"name": "Cob Growing",  "day": "Day 70–85",  "hint": "Watch for fall armyworm. Spray Spinetoram 0.5ml/L.", "prompt": "maize corn cob developing on plant green husk with silk threads close up, realistic agricultural photo"},
            {"name": "Harvest",      "day": "Day 90–110", "hint": "Harvest when husk turns brown. Yield: 5–8 tonnes/ha.", "prompt": "ripe golden yellow maize corn cobs ready for harvest farm field India, realistic photo"},
        ]
    },
    "sunflower": {
        "label": "Sunflower",
        "stages": [
            {"name": "Seed Sowing",   "day": "Day 1",      "hint": "Sow 1 seed/hill 4cm deep. Spacing 60x30cm.", "prompt": "sunflower seeds planted in dry farm soil close up realistic macro agricultural photo"},
            {"name": "Germination",   "day": "Day 4–6",    "hint": "Thin to 1 plant/hill at 10 days. Foliar spray DAP 2%.", "prompt": "sunflower seedling emerging from soil two tiny cotyledon leaves 5cm tall, realistic macro photo"},
            {"name": "Vegetative",    "day": "Day 15–35",  "hint": "Apply urea at 25 days. Control sunflower moth.", "prompt": "sunflower plant vegetative stage 60cm tall large green leaves farm field, realistic agricultural photo"},
            {"name": "Bud Formation", "day": "Day 40–50",  "hint": "Apply potash. Irrigate well. Place beehives nearby.", "prompt": "sunflower plant large round bud forming before blooming farm field close up, realistic photo"},
            {"name": "Full Bloom",    "day": "Day 55–65",  "hint": "No pesticide during flowering. Bees needed for pollination.", "prompt": "beautiful sunflower in full bloom bright yellow petals dark center farm field blue sky, realistic photo"},
            {"name": "Harvest",       "day": "Day 90–100", "hint": "Harvest when head back turns yellow-brown. Yield: 1.2–1.8 t/ha.", "prompt": "mature dried sunflower head with seeds ready for harvest farmer cutting, realistic photo"},
        ]
    },
    "groundnut": {
        "label": "Groundnut",
        "stages": [
            {"name": "Seed Sowing",  "day": "Day 1",       "hint": "Treat with Rhizobium. Sow 3–4cm deep in sandy loam.", "prompt": "groundnut peanut seeds planted in sandy loam soil farm rows close up realistic photo"},
            {"name": "Germination",  "day": "Day 5–8",     "hint": "Gap fill at 15 days. Apply gypsum 200kg/ha.", "prompt": "groundnut seedling emerging from sandy soil first leaves realistic macro agricultural photo"},
            {"name": "Branching",    "day": "Day 20–40",   "hint": "Apply urea 25kg/ha. Earth up at 30 days.", "prompt": "groundnut plant branching stage multiple stems sandy farm soil 30cm tall, realistic photo"},
            {"name": "Flowering",    "day": "Day 25–45",   "hint": "Yellow flowers appear. Apply gypsum. Do NOT disturb soil.", "prompt": "groundnut plant with small yellow flowers blooming sandy soil farm close up, realistic photo"},
            {"name": "Pegging",      "day": "Day 35–60",   "hint": "Pegs entering soil — do not weed or disturb now.", "prompt": "groundnut pegging stage curved peg stalk bending entering soil close up macro realistic photo"},
            {"name": "Harvest",      "day": "Day 100–120", "hint": "Pull plant to check pod maturity. Yield: 1.5–2.5 t/ha.", "prompt": "groundnut peanut plant pulled from sandy soil showing full pods roots harvest India, realistic photo"},
        ]
    },
    "cotton": {
        "label": "Cotton",
        "stages": [
            {"name": "Seed Sowing",     "day": "Day 1",       "hint": "Sow Bt cotton seeds. Spacing 90x60cm in black soil.", "prompt": "cotton seeds planted in black cotton soil farm rows India close up realistic photo"},
            {"name": "Seedling",        "day": "Day 7–10",    "hint": "Gap fill at 15 days. Apply starter dose fertilizer.", "prompt": "cotton seedling emerging from black soil small green shoot with two leaves, realistic macro photo"},
            {"name": "Vegetative",      "day": "Day 20–40",   "hint": "Apply NPK basal dose. Watch for whitefly.", "prompt": "cotton plant vegetative stage 50cm tall large green leaves black soil farm, realistic agricultural photo"},
            {"name": "Flowering",       "day": "Day 50–70",   "hint": "Pink then white flowers — critical stage. Watch for bollworm.", "prompt": "cotton plant with pink and white flowers blooming farm field India, realistic close up photo"},
            {"name": "Boll Formation",  "day": "Day 70–100",  "hint": "Spray Chlorantraniliprole for bollworm control.", "prompt": "cotton plant with green cotton bolls forming on branches farm field, realistic photo"},
            {"name": "Harvest",         "day": "Day 150–180", "hint": "Pick open bolls. Yield: 2–3 tonnes/ha.", "prompt": "cotton plant mature open white fluffy cotton bolls ready for picking harvest India, realistic photo"},
        ]
    },
}

DISEASE_STAGES = {
    "rice": {
        "label": "Rice Blast Disease",
        "stages": [
            {"name": "Healthy Plant",   "hint": "Maintain proper water level and balanced NPK nutrition.", "prompt": "healthy rice paddy plant vibrant green perfect leaves no disease flooded paddy field, realistic agricultural photo"},
            {"name": "Early Infection", "hint": "Apply Tricyclazole 0.6g/L immediately when spots appear.", "prompt": "rice leaf with early blast disease small diamond shaped grey spots brown border, realistic macro close up photo"},
            {"name": "Severe Blast",    "hint": "Spray Propiconazole at panicle emergence. Drain field immediately.", "prompt": "rice plant severe neck blast disease broken panicles empty grains wilting paddy field, realistic disease photo"},
            {"name": "After Treatment", "hint": "Apply urea after recovery. New healthy tillers will emerge.", "prompt": "rice paddy plant recovering after fungicide treatment new green healthy tillers growing, realistic agricultural photo"},
        ]
    },
    "tomato": {
        "label": "Tomato Early Blight",
        "stages": [
            {"name": "Healthy Plant",    "hint": "Maintain proper spacing. Avoid overhead irrigation.", "prompt": "healthy tomato plant vibrant green leaves no disease perfect farm field, realistic agricultural photo"},
            {"name": "Early Blight",     "hint": "Remove infected leaves. Spray Mancozeb 2g/L water.", "prompt": "tomato leaf with early blight small dark brown spots yellow halo beginning, realistic macro close up photo"},
            {"name": "Advanced Disease", "hint": "Continue weekly sprays. Remove all infected plant parts.", "prompt": "tomato plant severely affected early blight large dark brown spots wilting leaves farm, realistic disease photo"},
            {"name": "After Treatment",  "hint": "Apply calcium fertilizer. New healthy growth will emerge.", "prompt": "tomato plant recovering after mancozeb treatment new healthy green growth emerging, realistic photo"},
        ]
    },
}


def detect_type(prompt: str) -> str:
    p = prompt.lower()
    growth_kw  = ["growth", "grow", "stage", "stages", "seed to", "lifecycle", "development", "from seed", "germination", "harvest"]
    disease_kw = ["disease", "pest", "infection", "blight", "fungus", "worm", "insect", "virus", "affected", "blast", "spot"]
    if any(k in p for k in growth_kw):  return "growth"
    if any(k in p for k in disease_kw): return "disease"
    return "single"


def extract_crop(prompt: str) -> str | None:
    crops = ["tomato", "rice", "paddy", "maize", "corn", "sunflower", "groundnut", "cotton", "wheat", "sugarcane"]
    p = prompt.lower()
    for crop in crops:
        if crop in p:
            if crop == "paddy": return "rice"
            if crop == "corn":  return "maize"
            return crop
    return None


def call_stability(prompt: str) -> str:
    """Call Stability AI and save image, return filepath"""
    response = requests.post(
        "https://api.stability.ai/v2beta/stable-image/generate/core",
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Accept": "application/json"
        },
        files={"none": ""},
        data={
            "prompt": prompt,
            "output_format": "png",
            "aspect_ratio": "3:2",
        },
        timeout=60
    )
    result = response.json()
    if "image" not in result:
        raise Exception(f"Stability AI error: {result.get('message', result)}")
    image_bytes = base64.b64decode(result["image"])
    filename = f"{uuid.uuid4().hex}.png"
    filepath = os.path.join(SAVE_DIR, filename)
    with open(filepath, "wb") as f:
        f.write(image_bytes)
    return filepath


@router.post("/image/generate")
def generate_image(data: ImageRequest, db: Session = Depends(get_db)):
    try:
        img_type = detect_type(data.prompt)
        crop     = extract_crop(data.prompt)

        # ── GROWTH STAGES — one image per stage ──
        if img_type == "growth":
            crop_key  = crop if crop in GROWTH_STAGES else None
            stages_data = GROWTH_STAGES[crop_key]["stages"] if crop_key else []
            label       = GROWTH_STAGES[crop_key]["label"] if crop_key else (crop or "Crop")

            if not stages_data:
                # Generic 4-stage fallback
                crop_name = crop or "crop"
                stages_data = [
                    {"name": "Seed & Germination", "day": "Week 1",   "hint": "Prepare soil. Sow seeds at correct depth.", "prompt": f"{crop_name} seed germinating in soil close up realistic agricultural photo"},
                    {"name": "Seedling",            "day": "Week 2–3", "hint": "Ensure moisture. Apply starter fertilizer.", "prompt": f"{crop_name} seedling small green plant emerging farm field realistic photo"},
                    {"name": "Vegetative Growth",   "day": "Week 4–8", "hint": "Apply nitrogen fertilizer. Weed control.", "prompt": f"{crop_name} plant vegetative growth stage healthy green leaves farm India realistic photo"},
                    {"name": "Harvest Ready",       "day": "Week 10+", "hint": "Harvest at right stage for best quality.", "prompt": f"{crop_name} plant mature ready for harvest farmer picking India realistic photo"},
                ]
                label = crop_name.capitalize()

            results = []
            saved_paths = []
            for s in stages_data:
                try:
                    path = call_stability(s["prompt"])
                    results.append({
                        "name":       s["name"],
                        "day":        s["day"],
                        "hint":       s["hint"],
                        "image_path": path,
                    })
                    saved_paths.append(path)
                except Exception as e:
                    results.append({
                        "name":       s["name"],
                        "day":        s["day"],
                        "hint":       s["hint"],
                        "image_path": None,
                        "error":      str(e),
                    })

            db.add(ImageHistory(user_id=data.user_id, prompt=data.prompt,
                                image_type="growth_stages", image_paths=json.dumps(saved_paths)))
            db.commit()

            return JSONResponse({
                "type":   "growth_stages",
                "crop":   label,
                "stages": results,
            })

        # ── DISEASE STAGES — one image per stage ──
        elif img_type == "disease":
            disease_key  = crop if crop in DISEASE_STAGES else ("rice" if "rice" in data.prompt.lower() else "tomato")
            disease_data = DISEASE_STAGES[disease_key]

            results = []
            saved_paths = []
            for s in disease_data["stages"]:
                try:
                    path = call_stability(s["prompt"])
                    results.append({
                        "name":       s["name"],
                        "hint":       s["hint"],
                        "image_path": path,
                    })
                    saved_paths.append(path)
                except Exception as e:
                    results.append({
                        "name":       s["name"],
                        "hint":       s["hint"],
                        "image_path": None,
                        "error":      str(e),
                    })

            db.add(ImageHistory(user_id=data.user_id, prompt=data.prompt,
                                image_type="disease_stages", image_paths=json.dumps(saved_paths)))
            db.commit()

            return JSONResponse({
                "type":   "disease_stages",
                "label":  disease_data["label"],
                "stages": results,
            })

        # ── SINGLE IMAGE ──
        else:
            enhanced = (
                f"{data.prompt}, realistic agricultural photography, "
                f"Indian farming Tamil Nadu, professional quality, 4K"
            )
            path = call_stability(enhanced)
            db.add(ImageHistory(user_id=data.user_id, prompt=data.prompt,
                                image_type="single", image_paths=json.dumps([path])))
            db.commit()
            return JSONResponse({"type": "single", "image_path": path})

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)


@router.get("/image/file/{filename}")
def get_image(filename: str):
    filepath = os.path.join(SAVE_DIR, filename)
    if os.path.exists(filepath):
        return FileResponse(filepath, media_type="image/png")
    return JSONResponse({"error": "Image not found"}, status_code=404)