import requests

API_KEY = "YOUR_WEATHER_API_KEY"

def get_weather(city="Kochi"):

    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"

    response = requests.get(url).json()

    weather = response["weather"][0]["main"]
    temp = response["main"]["temp"]

    return {
        "weather": weather,
        "temperature": temp
    }


def generate_weather_alert(city="Kochi"):

    data = get_weather(city)

    weather = data["weather"]
    temp = data["temperature"]

    if weather == "Rain":
        alert = "Heavy rain expected. Avoid pesticide spraying."

    elif temp > 35:
        alert = "High temperature. Ensure proper irrigation."

    elif weather == "Thunderstorm":
        alert = "Thunderstorm alert. Protect crops."

    else:
        alert = "Weather conditions are normal."

    return {
        "weather": weather,
        "temperature": temp,
        "alert": alert
    }