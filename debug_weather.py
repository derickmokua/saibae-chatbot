import os
import requests
from dotenv import load_dotenv

load_dotenv()

openweathermap_api_key = os.getenv("OPENWEATHERMAP_API_KEY")

def get_weather_data(city="Nairobi"):
    if not openweathermap_api_key:
        print("No API Key")
        return None
    try:
        weather_url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={openweathermap_api_key}&units=metric"
        print(f"Fetching: {weather_url}")
        response = requests.get(weather_url)
        print(f"Status: {response.status_code}")
        response.raise_for_status()
        data = response.json()
        return {
            "temp": data['main']['temp'],
            "feels_like": data['main']['feels_like'],
            "description": data['weather'][0]['description']
        }
    except Exception as e:
        print(f"Weather fetch failed: {e}")
        return None

print(get_weather_data("Nairobi"))
