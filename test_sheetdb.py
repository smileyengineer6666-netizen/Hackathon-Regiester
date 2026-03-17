import requests
import json

url = "https://sheetdb.io/api/v1/lt7jod8971khb/import/json"
payload = {
    "json": [
        {
            "Timestamp": "2023-10-27 10:00:00",
            "Team Name": "Debug Team 3",
            "Leader Name": "Debug Leader 3"
        }
    ]
}

print(f"Testing POST to {url}...")
try:
    response = requests.post(url, json=payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.text}")
except Exception as e:
    print(f"Error: {e}")
