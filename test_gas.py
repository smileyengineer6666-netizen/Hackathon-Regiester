
import urllib.request
import json
import ssl

url = "https://script.google.com/macros/s/AKfycbzMKbWcHyFxDlMUl1ZNUFsYWBjZXuLoSjPFwSOCcsoCiMZPfieFSLj5wO2HdozQhDTBDA/exec"

data = {
    "timestamp": "2026-02-17T12:00:00Z",
    "teamName": "Test Team Python",
    "leaderName": "Test Leader",
    "leaderEmail": "test@example.com",
    "leaderPhone": "1234567890",
    "leaderLinkedIn": "https://linkedin.com",
    "leaderGitHub": "https://github.com",
    "member2Name": "Member 2",
    "totalMembers": 2,
    "teamMembers": "Test Leader, Member 2"
}

json_data = json.dumps(data).encode('utf-8')

# Bypass SSL verification if needed (for local dev environments sometimes)
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

req = urllib.request.Request(url, data=json_data, headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req, context=ctx) as response:
        print(f"Status: {response.status}")
        content = response.read().decode('utf-8')
        if "<title>" in content:
            start = content.find("<title>") + 7
            end = content.find("</title>")
            print(f"HTML Title: {content[start:end]}")
        
        if "Script function not found" in content:
            print("Error: Script function not found")
        elif "Google Accounts" in content:
             print("Error: Redirected to Google Login (Permission Issue)")
        else:
             print(f"Response Start: {content[:200]}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code} - {e.reason}")
    print(e.read().decode('utf-8'))
except urllib.error.URLError as e:
    print(f"URL Error: {e.reason}")
except Exception as e:
    print(f"Error: {e}")
