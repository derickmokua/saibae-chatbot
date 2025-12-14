import requests

try:
    print("Sending request...")
    response = requests.post(
        "http://localhost:8000/whatsapp",
        data={"Body": "Hello Saibae", "From": "whatsapp:+1234567890"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        timeout=10
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.text}")
except Exception as e:
    print(f"Error: {e}")
