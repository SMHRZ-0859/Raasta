import requests
import random
import os
from dotenv import load_dotenv

load_dotenv('.env.local')

SUPABASE_URL = os.environ.get('NEXT_PUBLIC_SUPABASE_URL')
SUPABASE_KEY = os.environ.get('NEXT_PUBLIC_SUPABASE_ANON_KEY')

headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json"
}

def generate():
    print(f"Connecting to {SUPABASE_URL}")
    
    # 1. Clear old buses
    requests.delete(f"{SUPABASE_URL}/rest/v1/buses", headers=headers)
    
    # 2. Get routes
    r_resp = requests.get(f"{SUPABASE_URL}/rest/v1/routes?select=id,name", headers=headers)
    routes = r_resp.json()
    if not routes:
        print("No routes found.")
        return

    # 3. Get stops with coordinates to place buses near them
    s_resp = requests.get(f"{SUPABASE_URL}/rest/v1/stops?select=latitude,longitude&latitude=neq.0", headers=headers)
    stops = s_resp.json()
    if not stops:
        print("No stops with coordinates found.")
        return

    buses = []
    print(f"Generating 400 mock buses for {len(routes)} routes...")
    
    for i in range(400):
        route = random.choice(routes)
        stop = random.choice(stops)
        
        # Add slight jitter to stop location
        lat = stop['latitude'] + (random.random() - 0.5) * 0.01 
        lng = stop['longitude'] + (random.random() - 0.5) * 0.01

        buses.append({
            "registration_number": f"KTC-{2000 + i}",
            "route_id": route['id'],
            "current_latitude": lat,
            "current_longitude": lng,
            "active": True,
            "heading": random.randint(0, 360),
            "speed": random.randint(5, 60)
        })

    # Bulk insert
    for i in range(0, len(buses), 50):
        batch = buses[i:i+50]
        res = requests.post(f"{SUPABASE_URL}/rest/v1/buses", headers=headers, json=batch)
        print(f"Batch {i//50 + 1}: {res.status_code}")

if __name__ == "__main__":
    generate()
