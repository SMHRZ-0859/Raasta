import json
import os
import requests
from dotenv import load_dotenv

load_dotenv('.env.local')

def seed_database():
    url = os.environ.get('NEXT_PUBLIC_SUPABASE_URL')
    key = os.environ.get('NEXT_PUBLIC_SUPABASE_ANON_KEY')

    if not url or not key:
        print("Missing Supabase credentials in .env.local")
        return

    rest_url = f"{url}/rest/v1"
    headers = {
        "apikey": key,
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
        "Prefer": "return=representation"
    }

    if not os.path.exists('processed_data.json'):
        print("processed_data.json not found.")
        return

    with open('processed_data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)

    # 1. UPSERT STOPS
    print(f"Syncing {len(data['stops'])} stops...")
    stops_to_insert = []
    for s in data['stops']:
        stops_to_insert.append({
            "name": s['name'],
            "latitude": s.get('latitude', 0),
            "longitude": s.get('longitude', 0),
            "active": True
        })
    
    # Use on_conflict for stops (assuming unique name)
    upsert_headers = {**headers, "Prefer": "resolution=merge-duplicates,return=representation"}
    
    # We'll fetch all stops after upserting to be 100% sure we have all IDs
    for i in range(0, len(stops_to_insert), 100):
        batch = stops_to_insert[i:i+100]
        requests.post(f"{rest_url}/stops", headers=upsert_headers, json=batch)
    
    print("Fetching all stop IDs...")
    stops_db = []
    offset = 0
    while True:
        resp = requests.get(f"{rest_url}/stops?select=id,name&limit=1000&offset={offset}", headers=headers).json()
        if not resp: break
        stops_db.extend(resp)
        offset += 1000
    stop_name_to_id = {s['name']: s['id'] for s in stops_db}
    print(f"Mapped {len(stop_name_to_id)} stops.")

    # 2. UPSERT ROUTES
    print(f"Syncing {len(data['routes'])} routes...")
    routes_to_insert = []
    for r in data['routes']:
        routes_to_insert.append({
            "name": r['name'],
            "active": True
        })
    
    for i in range(0, len(routes_to_insert), 100):
        batch = routes_to_insert[i:i+100]
        requests.post(f"{rest_url}/routes", headers=upsert_headers, json=batch)
    
    print("Fetching all route IDs...")
    routes_db = []
    offset = 0
    while True:
        resp = requests.get(f"{rest_url}/routes?select=id,name&limit=1000&offset={offset}", headers=headers).json()
        if not resp: break
        routes_db.extend(resp)
        offset += 1000
    route_name_to_id = {r['name']: r['id'] for r in routes_db}
    print(f"Mapped {len(route_name_to_id)} routes.")

    # 3. INSERT ROUTE STOPS
    print("Clearing old route stops...")
    # Delete all (be careful, using a filter that matches all or just delete without filter if allowed)
    requests.delete(f"{rest_url}/route_stops?id=gt.-1", headers=headers) # Assuming integer ID or similar
    # If using UUIDs, we might need a different approach or just truncate via SQL if we had access.
    # For PostgREST, deleting with a broad filter usually works.
    requests.delete(f"{rest_url}/route_stops?route_id=not.is.null", headers=headers)

    print("Preparing route stops...")
    route_stops_to_insert = []
    for r in data['routes']:
        r_id = route_name_to_id.get(r['name'])
        if not r_id: continue
        
        for idx, s in enumerate(r['stops']):
            s_id = stop_name_to_id.get(s['name'])
            if not s_id: continue
            
            route_stops_to_insert.append({
                "route_id": r_id,
                "stop_id": s_id,
                "order_index": idx
            })

    print(f"Inserting {len(route_stops_to_insert)} route-stop connections...")
    for i in range(0, len(route_stops_to_insert), 200):
        batch = route_stops_to_insert[i:i+200]
        resp = requests.post(f"{rest_url}/route_stops", headers=headers, json=batch)
        if resp.status_code not in [200, 201]:
            print(f"Batch {i//200 + 1} failed: {resp.text}")

    print("Seeding finished successfully!")

if __name__ == "__main__":
    seed_database()
