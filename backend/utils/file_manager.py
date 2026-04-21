import json
import os
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

CHAT_FILE = os.path.join(BASE_DIR, "storage", "chat_history.json")
PROFILE_FILE = os.path.join(BASE_DIR, "storage", "farmer_profiles.json")


# -------------------------
# Read JSON
# -------------------------

def read_json(path):

    if not os.path.exists(path):
        return []

    with open(path, "r") as f:
        return json.load(f)


# -------------------------
# Write JSON
# -------------------------

def write_json(path, data):

    with open(path, "w") as f:
        json.dump(data, f, indent=4)


# -------------------------
# Save Chat
# -------------------------

def save_chat(user_id, message, response):

    chats = read_json(CHAT_FILE)

    chats.append({
        "user_id": user_id,
        "message": message,
        "response": response,
        "time": str(datetime.now())
    })

    write_json(CHAT_FILE, chats)


# -------------------------
# Save Farmer Profile
# -------------------------

def save_profile(profile):

    profiles = read_json(PROFILE_FILE)

    profiles.append(profile)

    write_json(PROFILE_FILE, profiles)