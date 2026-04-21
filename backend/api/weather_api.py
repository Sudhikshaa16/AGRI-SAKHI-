from fastapi import APIRouter
import requests

router = APIRouter(prefix="/weather")

# API_KEY = "YOUR_WEATHER_API_KEY"


@router.get("/current")
def current_weather():

    city = "Kerala"

    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"

    data = requests.get(url).json()

    return {
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "description": data["weather"][0]["description"]
    }