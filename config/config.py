import os
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

# Storage paths
CHAT_HISTORY = os.path.join(BASE_DIR,"storage/chat_history.json")
FARMER_PROFILES = os.path.join(BASE_DIR,"storage/farmer_profiles.json")

UPLOADED_IMAGES = os.path.join(BASE_DIR,"storage/uploaded_images")
GENERATED_IMAGES = os.path.join(BASE_DIR,"storage/generated_images")

# Vector database
VECTOR_DB = os.path.join(BASE_DIR,"vector_store/faiss_index")

# Weather API
WEATHER_API_KEY = os.getenv("WEATHER_API_KEY")