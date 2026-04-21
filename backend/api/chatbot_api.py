# from fastapi import APIRouter
# from pydantic import BaseModel
# from googletrans import Translator

# router = APIRouter()
# translator = Translator()

# class ChatRequest(BaseModel):
#     message: str
#     user_id: str

# # 🌍 Detect Language
# def detect_language(text):
#     try:
#         lang = translator.detect(text).lang
#         return lang
#     except:
#         return "en"

# # 🌍 Translate Text
# def translate_text(text, dest_lang):
#     try:
#         return translator.translate(text, dest=dest_lang).text
#     except:
#         return text

# @router.post("/chatbot/chat")
# def chat(req: ChatRequest):
#     user_msg = req.message

#     # Step 1: Detect language
#     lang = detect_language(user_msg)

#     # Step 2: Convert input to English (if needed)
#     if lang != "en":
#         user_msg_en = translate_text(user_msg, "en")
#     else:
#         user_msg_en = user_msg

#     # Step 3: Your existing logic (replace this with your AI logic)
#     if "rice" in user_msg_en.lower():
#         response_en = "Rice grows best in warm climates with good water supply."
#     else:
#         response_en = "I can help with farming, crops, fertilizers and weather."

#     # Step 4: Translate back to user's language
#     final_response = translate_text(response_en, lang)

#     return {
#         "language": lang,
#         "response": final_response
#     }

# from fastapi import APIRouter
# from pydantic import BaseModel
# from deep_translator import GoogleTranslator

# router = APIRouter()

# class ChatRequest(BaseModel):
#     message: str
#     user_id: str


# # 🌍 Detect Language (manual + safe fallback)
# def detect_language(text):
#     try:
#         # simple detection based on characters
#         if any('\u0B80' <= ch <= '\u0BFF' for ch in text):
#             return "ta"  # Tamil
#         elif any('\u0D00' <= ch <= '\u0D7F' for ch in text):
#             return "ml"  # Malayalam
#         else:
#             return "en"
#     except:
#         return "en"


# # 🌍 Translate Text
# def translate_text(text, source="auto", target="en"):
#     try:
#         return GoogleTranslator(source=source, target=target).translate(text)
#     except:
#         return text


# @router.post("/chatbot/chat")
# def chat(req: ChatRequest):

#     user_msg = req.message

#     # 🔍 Step 1: Detect Language
#     lang = detect_language(user_msg)

#     # 🔄 Step 2: Convert to English
#     if lang != "en":
#         user_msg_en = translate_text(user_msg, source="auto", target="en")
#     else:
#         user_msg_en = user_msg

#     # 🧠 Step 3: YOUR SMART LOGIC (connect modules here later)

#     if "rice" in user_msg_en.lower():
#         response_en = "Rice grows best in warm climates with sufficient water."
#     elif "fertilizer" in user_msg_en.lower():
#         response_en = "Use nitrogen-rich fertilizers like urea."
#     elif "weather" in user_msg_en.lower():
#         response_en = "Weather looks suitable for farming today."
#     else:
#         response_en = "I can help with crops, fertilizers, disease, and weather."

#     # 🔄 Step 4: Convert back to original language
#     final_response = translate_text(response_en, source="en", target=lang)

#     return {
#         "detected_language": lang,
#         "response": final_response
#     }


# from fastapi import APIRouter
# from pydantic import BaseModel
# from deep_translator import GoogleTranslator

# router = APIRouter()

# class ChatRequest(BaseModel):
#     message: str
#     user_id: str


# def detect_language(text):
#     try:
#         if any('\u0B80' <= ch <= '\u0BFF' for ch in text):
#             return "ta"
#         elif any('\u0D00' <= ch <= '\u0D7F' for ch in text):
#             return "ml"
#         else:
#             return "en"
#     except:
#         return "en"


# def translate_text(text, source="auto", target="en"):
#     try:
#         return GoogleTranslator(source=source, target=target).translate(text)
#     except:
#         return text


# def get_response(msg: str) -> str:
#     m = msg.lower()

#     # ── Greetings ──
#     if any(w in m for w in ["hello", "hi", "hey", "vanakkam", "namaste"]):
#         return "Hello! I'm Agri-Sakhi 🌿 Ask me anything about crops, fertilizers, soil, diseases or government schemes!"

#     # ── Soil types ──
#     if "sandy" in m or "sand" in m:
#         return (
#             "For sandy soil, these crops work well:\n"
#             "🥜 Groundnut — excellent for sandy soil\n"
#             "🌻 Sunflower — drought tolerant\n"
#             "🌽 Maize — good with irrigation\n"
#             "🥕 Carrot, Radish — root vegetables thrive\n"
#             "🌿 Watermelon, Cucumber — good summer crops\n\n"
#             "Tip: Sandy soil drains fast — add organic compost to retain moisture."
#         )
#     if "black" in m or "cotton soil" in m:
#         return (
#             "Black cotton soil is ideal for:\n"
#             "🌸 Cotton — best crop for this soil\n"
#             "🌾 Sorghum (Jowar) — very suitable\n"
#             "🌻 Sunflower — good yield\n"
#             "🫘 Soybean — nitrogen fixing\n"
#             "🌾 Wheat — good in Rabi season\n\n"
#             "Tip: Black soil retains water well — avoid over-irrigation."
#         )
#     if "red" in m or "laterite" in m:
#         return (
#             "For red/laterite soil, good crops are:\n"
#             "🥜 Groundnut — very suitable\n"
#             "🌾 Ragi (Finger millet) — ideal\n"
#             "🫘 Pulses — green gram, black gram\n"
#             "🍍 Pineapple, Cashew — cash crops\n\n"
#             "Tip: Red soil is low in nitrogen — use compost and urea regularly."
#         )
#     if "clay" in m:
#         return (
#             "Clay soil is suitable for:\n"
#             "🌾 Paddy (Rice) — loves clay soil\n"
#             "🌾 Wheat — good yield\n"
#             "🥬 Leafy vegetables — spinach, cabbage\n\n"
#             "Tip: Clay soil retains too much water — ensure proper drainage channels."
#         )
#     if "loam" in m or "alluvial" in m:
#         return (
#             "Loamy/alluvial soil is the most fertile! Great for:\n"
#             "🍅 Tomato, Brinjal, Chilli\n"
#             "🌾 Wheat, Paddy\n"
#             "🌽 Maize\n"
#             "🥬 All vegetables grow well\n\n"
#             "You're lucky — loamy soil gives excellent yield for most crops!"
#         )

#     # ── Crops ──
#     if any(w in m for w in ["rice", "paddy", "நெல்"]):
#         return (
#             "🌾 Rice / Paddy Cultivation Guide:\n\n"
#             "• Best soil: Clay or loamy soil\n"
#             "• Season: Kharif (Jun-Oct) or Rabi (Nov-Mar)\n"
#             "• Water: Needs 1200-1800mm rainfall or irrigation\n"
#             "• Fertilizer: NPK 120:60:60 kg/hectare\n"
#             "  - Urea: 260 kg/ha (split in 3 doses)\n"
#             "  - DAP: 130 kg/ha as basal\n"
#             "• Duration: 120-150 days\n"
#             "• Yield: 4-6 tonnes/hectare\n\n"
#             "Common diseases: Blast, Brown spot, Bacterial blight"
#         )
#     if any(w in m for w in ["maize", "corn", "மக்காசோளம்"]):
#         return (
#             "🌽 Maize Cultivation Guide:\n\n"
#             "• Best soil: Well-drained loamy or sandy loam\n"
#             "• Season: Kharif and Rabi both suitable\n"
#             "• Fertilizer: NPK 150:75:75 kg/ha\n"
#             "• Duration: 90-110 days\n"
#             "• Yield: 5-8 tonnes/hectare\n\n"
#             "Tip: Maize needs good sunlight — avoid waterlogged areas."
#         )
#     if any(w in m for w in ["tomato", "தக்காளி"]):
#         return (
#             "🍅 Tomato Cultivation Guide:\n\n"
#             "• Best soil: Sandy loam, well-drained\n"
#             "• Temperature: 20-27°C ideal\n"
#             "• Fertilizer: NPK 120:80:80 + calcium\n"
#             "• Duration: 60-80 days after transplanting\n"
#             "• Common issues: Leaf curl virus, early blight\n"
#             "• Yield: 25-35 tonnes/hectare\n\n"
#             "Tip: Use drip irrigation for best results."
#         )
#     if any(w in m for w in ["sunflower", "சூரியகாந்தி"]):
#         return (
#             "🌻 Sunflower Cultivation Guide:\n\n"
#             "• Best soil: Sandy loam, black soil\n"
#             "• Season: Rabi (Oct-Feb) in Tamil Nadu\n"
#             "• Fertilizer: NPK 90:60:60 kg/ha\n"
#             "• Duration: 90-100 days\n"
#             "• Yield: 1.2-1.8 tonnes/hectare oil seed\n\n"
#             "Tip: Sunflower is drought tolerant — ideal for water-scarce areas."
#         )
#     if any(w in m for w in ["cotton", "பருத்தி"]):
#         return (
#             "🌸 Cotton Cultivation Guide:\n\n"
#             "• Best soil: Black cotton soil\n"
#             "• Season: Kharif (May-Jun sowing)\n"
#             "• Fertilizer: NPK 150:75:75 kg/ha\n"
#             "• Duration: 150-180 days\n"
#             "• Watch for: Bollworm, whitefly\n\n"
#             "Tip: Use Bt cotton varieties for bollworm resistance."
#         )
#     if any(w in m for w in ["groundnut", "கடலை", "peanut"]):
#         return (
#             "🥜 Groundnut Cultivation Guide:\n\n"
#             "• Best soil: Sandy loam, red soil\n"
#             "• Season: Kharif and summer\n"
#             "• Fertilizer: NPK 25:50:75 kg/ha (low N — it fixes its own!)\n"
#             "• Duration: 100-120 days\n"
#             "• Yield: 1.5-2.5 tonnes/hectare\n\n"
#             "Tip: Groundnut fixes nitrogen — improves soil fertility for next crop."
#         )

#     # ── Fertilizer ──
#     if any(w in m for w in ["fertilizer", "fertiliser", "உரம்", "npk", "urea", "dap"]):
#         return (
#             "🧪 Fertilizer Guide:\n\n"
#             "Common fertilizers used in Tamil Nadu:\n\n"
#             "• Urea (46% N) — for leaf growth, green color\n"
#             "  Apply: 2-3 split doses during crop growth\n\n"
#             "• DAP (18:46:0) — basal dose at planting\n"
#             "  Good for root development\n\n"
#             "• MOP/Potash (0:0:60) — for fruit quality\n"
#             "  Apply at flowering stage\n\n"
#             "• NPK 10:26:26 — for vegetable crops\n\n"
#             "• Zinc Sulphate — for zinc deficiency\n"
#             "  Symptoms: white stripes on leaves\n\n"
#             "Tell me your specific crop for exact dosage! 🌱"
#         )

#     # ── Disease ──
#     if any(w in m for w in ["disease", "pest", "நோய்", "insect", "fungus", "blight", "worm", "virus"]):
#         return (
#             "🔬 Common Crop Diseases & Treatment:\n\n"
#             "🍃 Fungal diseases:\n"
#             "• Early/Late Blight — Mancozeb 2g/L water\n"
#             "• Powdery Mildew — Sulphur 2g/L water\n"
#             "• Rust — Propiconazole 1ml/L\n\n"
#             "🐛 Pest control:\n"
#             "• Aphids/Whitefly — Imidacloprid 0.5ml/L\n"
#             "• Bollworm — Chlorantraniliprole 0.4ml/L\n"
#             "• Fall Armyworm — Spinetoram 0.5ml/L\n\n"
#             "🌿 Organic options:\n"
#             "• Neem oil 5ml/L — for most pests\n"
#             "• Trichoderma — soil fungal diseases\n\n"
#             "Upload a photo in Disease Detection page for exact diagnosis!"
#         )

#     # ── Weather ──
#     if any(w in m for w in ["weather", "rain", "வானிலை", "மழை", "temperature", "forecast"]):
#         return (
#             "🌤 Weather & Farming Tips:\n\n"
#             "Current season advice for Tamil Nadu:\n\n"
#             "• Irrigate in early morning (6-8 AM) to reduce evaporation\n"
#             "• Avoid pesticide spraying before rain or in strong wind\n"
#             "• Heavy rain expected? Drain waterlogged fields immediately\n"
#             "• Dry spell? Mulch your fields to retain soil moisture\n\n"
#             "Check the Dashboard for live weather data! 🌦"
#         )

#     # ── Government schemes ──
#     if any(w in m for w in ["scheme", "subsidy", "திட்டம்", "pm-kisan", "kisan", "government", "loan", "insurance"]):
#         return (
#             "🏛 Government Schemes for Farmers:\n\n"
#             "• PM-KISAN — ₹6,000/year (3 installments of ₹2,000)\n"
#             "  Apply: pmkisan.gov.in\n\n"
#             "• PMFBY (Crop Insurance) — 1.5-2% premium\n"
#             "  Covers crop loss due to natural disasters\n\n"
#             "• Kisan Credit Card — Low interest crop loan\n"
#             "  Interest: 4-7% per annum\n\n"
#             "• TN Agriculture Dept Subsidies:\n"
#             "  - 50% subsidy on drip irrigation\n"
#             "  - Free soil testing\n"
#             "  - Seed subsidy for certified seeds\n\n"
#             "Check Scheme Alerts page for latest updates! 📋"
#         )

#     # ── Irrigation ──
#     if any(w in m for w in ["irrigation", "water", "நீர்", "drip", "sprinkler"]):
#         return (
#             "💧 Irrigation Guide:\n\n"
#             "• Drip irrigation — Best for vegetables, saves 40% water\n"
#             "• Sprinkler — Good for groundnut, wheat\n"
#             "• Flood irrigation — For paddy only\n"
#             "• Furrow irrigation — For maize, sugarcane\n\n"
#             "Water requirement by crop:\n"
#             "🌾 Rice: 1200-1800mm\n"
#             "🌽 Maize: 500-800mm\n"
#             "🌻 Sunflower: 400-600mm\n"
#             "🍅 Tomato: 400-600mm\n\n"
#             "Tip: 50% subsidy available on drip irrigation from TN govt!"
#         )

#     # ── What crop to grow ──
#     if any(w in m for w in ["what crop", "which crop", "என்ன பயிர்", "suggest crop", "recommend crop", "grow"]):
#         return (
#             "🌱 To recommend the best crop, tell me:\n\n"
#             "1. Your soil type (sandy/black/red/clay/loamy)\n"
#             "2. Season (Kharif Jun-Oct / Rabi Nov-Mar / Summer Mar-Jun)\n"
#             "3. Water availability (rainfed / irrigated)\n"
#             "4. Your district in Tamil Nadu\n\n"
#             "Or use the Crop Recommendation page for precise AI-based suggestions! 🌾"
#         )

#     # ── Default ──
#     return (
#         "🌿 I can help you with:\n\n"
#         "• 🌾 Crop recommendations (tell me your soil type!)\n"
#         "• 🧪 Fertilizer dosage for any crop\n"
#         "• 🔬 Disease & pest identification\n"
#         "• 🌤 Weather-based farming advice\n"
#         "• 🏛 Government schemes & subsidies\n"
#         "• 💧 Irrigation guidance\n\n"
#         "Just ask me anything about farming! 😊"
#     )


# @router.post("/chatbot/chat")
# def chat(req: ChatRequest):
#     user_msg = req.message
#     lang = detect_language(user_msg)

#     # Translate to English for processing
#     user_msg_en = translate_text(user_msg, source="auto", target="en") if lang != "en" else user_msg

#     # Get response in English
#     response_en = get_response(user_msg_en)

#     # Translate back to original language
#     final_response = translate_text(response_en, source="en", target=lang) if lang != "en" else response_en

#     return {
#         "detected_language": lang,
#         "response": final_response
#     }




# backend/api/chatbot_api.py
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from deep_translator import GoogleTranslator
from database import get_db, ChatHistory

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    user_id: str = "farmer1"


def detect_language(text):
    try:
        if any('\u0B80' <= ch <= '\u0BFF' for ch in text):
            return "ta"
        elif any('\u0D00' <= ch <= '\u0D7F' for ch in text):
            return "ml"
        else:
            return "en"
    except:
        return "en"


def translate_text(text, source="auto", target="en"):
    try:
        return GoogleTranslator(source=source, target=target).translate(text)
    except:
        return text


def get_response(msg: str) -> str:
    m = msg.lower()

    if any(w in m for w in ["hello","hi","hey","vanakkam","namaste"]):
        return "Hello! I'm Agri-Sakhi 🌿 Ask me anything about crops, fertilizers, soil, diseases or government schemes!"

    if "sandy" in m or "sand" in m:
        return "For sandy soil:\n🥜 Groundnut — excellent\n🌻 Sunflower — drought tolerant\n🌽 Maize — good with irrigation\n🥕 Carrot, Radish — root vegetables thrive\n\nTip: Add organic compost to retain moisture."
    if "black" in m or "cotton soil" in m:
        return "Black cotton soil is ideal for:\n🌸 Cotton — best crop\n🌾 Sorghum — very suitable\n🌻 Sunflower — good yield\n🫘 Soybean — nitrogen fixing\n\nTip: Avoid over-irrigation."
    if "red" in m or "laterite" in m:
        return "For red/laterite soil:\n🥜 Groundnut — very suitable\n🌾 Ragi — ideal\n🫘 Pulses — green gram, black gram\n\nTip: Low in nitrogen — use compost and urea."
    if "clay" in m:
        return "Clay soil is suitable for:\n🌾 Paddy — loves clay\n🌾 Wheat\n🥬 Leafy vegetables\n\nTip: Ensure proper drainage channels."
    if "loam" in m or "alluvial" in m:
        return "Loamy soil is the most fertile! Great for:\n🍅 Tomato, Brinjal, Chilli\n🌾 Wheat, Paddy\n🌽 Maize\n🥬 All vegetables grow well!"

    if any(w in m for w in ["rice","paddy","நெல்"]):
        return "🌾 Rice Guide:\n• Soil: Clay or loamy\n• Season: Kharif or Rabi\n• Fertilizer: NPK 120:60:60 kg/ha\n• Urea: 260kg/ha in 3 doses\n• Duration: 120–150 days\n• Yield: 4–6 tonnes/ha\n\nDisease watch: Blast, Brown spot"
    if any(w in m for w in ["maize","corn","மக்காசோளம்"]):
        return "🌽 Maize Guide:\n• Soil: Well-drained loamy\n• Fertilizer: NPK 150:75:75 kg/ha\n• Duration: 90–110 days\n• Yield: 5–8 tonnes/ha\n\nTip: Needs good sunlight — avoid waterlogging."
    if any(w in m for w in ["tomato","தக்காளி"]):
        return "🍅 Tomato Guide:\n• Soil: Sandy loam\n• Temp: 20–27°C\n• Fertilizer: NPK 120:80:80 + calcium\n• Duration: 60–80 days\n• Yield: 25–35 tonnes/ha\n\nTip: Use drip irrigation."
    if any(w in m for w in ["sunflower","சூரியகாந்தி"]):
        return "🌻 Sunflower Guide:\n• Soil: Sandy loam, black soil\n• Season: Rabi in Tamil Nadu\n• Fertilizer: NPK 90:60:60 kg/ha\n• Duration: 90–100 days\n• Drought tolerant — ideal for water-scarce areas."
    if any(w in m for w in ["cotton","பருத்தி"]):
        return "🌸 Cotton Guide:\n• Soil: Black cotton soil\n• Season: Kharif\n• Fertilizer: NPK 150:75:75 kg/ha\n• Duration: 150–180 days\n• Watch for: Bollworm, whitefly"
    if any(w in m for w in ["groundnut","கடலை","peanut"]):
        return "🥜 Groundnut Guide:\n• Soil: Sandy loam, red soil\n• Fertilizer: NPK 25:50:75 kg/ha\n• Duration: 100–120 days\n• Fixes nitrogen — improves soil for next crop!"

    if any(w in m for w in ["fertilizer","fertiliser","உரம்","npk","urea","dap"]):
        return "🧪 Fertilizer Guide:\n\n• Urea (46%N) — leaf growth\n• DAP (18:46:0) — basal dose, root development\n• MOP/Potash (0:0:60) — fruit quality\n• NPK 10:26:26 — vegetables\n• Zinc Sulphate — zinc deficiency\n\nTell me your crop for exact dosage!"

    if any(w in m for w in ["disease","pest","நோய்","insect","fungus","blight","worm","virus"]):
        return "🔬 Disease & Pest Control:\n\n🍃 Fungal:\n• Early Blight — Mancozeb 2g/L\n• Powdery Mildew — Sulphur 2g/L\n• Rust — Propiconazole 1ml/L\n\n🐛 Pests:\n• Aphids — Imidacloprid 0.5ml/L\n• Bollworm — Chlorantraniliprole 0.4ml/L\n• FAW — Spinetoram 0.5ml/L\n\n🌿 Organic: Neem oil 5ml/L\n\nUpload photo in Disease Detection for exact diagnosis!"

    if any(w in m for w in ["weather","rain","வானிலை","மழை","temperature","forecast"]):
        return "🌤 Weather Tips:\n• Irrigate 6–8 AM to reduce evaporation\n• Avoid spraying before rain\n• Drain waterlogged fields after heavy rain\n• Mulch fields during dry spells\n\nCheck Dashboard for live weather! 🌦"

    if any(w in m for w in ["scheme","subsidy","திட்டம்","pm-kisan","kisan","government","loan","insurance"]):
        return "🏛 Government Schemes:\n\n• PM-KISAN — ₹6,000/year\n  Apply: pmkisan.gov.in\n\n• PMFBY Insurance — 1.5% premium\n  Covers natural disaster losses\n\n• Kisan Credit Card — 4–7% interest\n\n• TN Subsidies:\n  - 50% on drip irrigation\n  - Free soil testing\n  - Certified seed subsidy\n\nCheck Scheme Alerts for latest updates!"

    if any(w in m for w in ["irrigation","water","நீர்","drip","sprinkler"]):
        return "💧 Irrigation Guide:\n• Drip — vegetables, saves 40% water\n• Sprinkler — groundnut, wheat\n• Flood — paddy only\n• Furrow — maize, sugarcane\n\nWater needs:\n🌾 Rice: 1200–1800mm\n🌽 Maize: 500–800mm\n🌻 Sunflower: 400–600mm\n\n50% subsidy on drip from TN govt!"

    if any(w in m for w in ["what crop","which crop","என்ன பயிர்","suggest","recommend","grow"]):
        return "🌱 To recommend the best crop, tell me:\n1. Soil type (sandy/black/red/clay/loamy)\n2. Season (Kharif/Rabi/Summer)\n3. Water availability\n4. Your district\n\nOr use Crop Recommendation page for precise AI suggestions!"

    return "🌿 I can help with:\n• 🌾 Crop recommendations\n• 🧪 Fertilizer dosage\n• 🔬 Disease & pest control\n• 🌤 Weather advice\n• 🏛 Government schemes\n• 💧 Irrigation guidance\n\nJust ask anything about farming! 😊"


@router.post("/chatbot/chat")
def chat(req: ChatRequest, db: Session = Depends(get_db)):
    user_msg = req.message
    lang = detect_language(user_msg)

    user_msg_en = translate_text(user_msg, source="auto", target="en") if lang != "en" else user_msg
    response_en = get_response(user_msg_en)
    final_response = translate_text(response_en, source="en", target=lang) if lang != "en" else response_en

    # ✅ Save both user message and bot response to DB
    db.add(ChatHistory(user_id=req.user_id, sender="user",  message=user_msg,       language=lang))
    db.add(ChatHistory(user_id=req.user_id, sender="bot",   message=final_response, language=lang))
    db.commit()

    return {"detected_language": lang, "response": final_response}