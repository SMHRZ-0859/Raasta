import json
import re
import os
import time
from geopy.geocoders import Nominatim
from geopy.exc import GeocoderTimedOut

def normalize_stop_name(name):
    n = name.lower().strip()
    n = re.sub(r'[^a-zA-Z0-9\s]', '', n)
    n = n.replace(' ', '_')
    return n.strip('_')

def process_all_routes():
    # Load existing data if possible to preserve coordinates
    existing_stops = {}
    if os.path.exists('processed_data.json'):
        try:
            with open('processed_data.json', 'r', encoding='utf-8') as f:
                old_data = json.load(f)
                for s in old_data.get('stops', []):
                    existing_stops[s['name']] = (s['latitude'], s['longitude'])
        except: pass

    # Find all raw route files
    raw_files = [f for f in os.listdir('.') if (f.startswith('raw-routes') or f == 'raw-routes.txt') and f.endswith('.txt')]
    
    all_raw_routes = []
    print(f"Processing {len(raw_files)} files: {raw_files}")
    
    for filename in raw_files:
        print(f"Parsing {filename}...")
        with open(filename, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
            # Regex to find Route #: and Stops:
            matches = re.findall(r'Route\s+#:\s*(.*?)\s*\nStops:\s*\n(.*?)(?=\nRoute\s+#:|\Z)', content, re.DOTALL | re.IGNORECASE)
            all_raw_routes.extend(matches)

    print(f"Found {len(all_raw_routes)} routes total.")
    
    unique_stops = {}
    processed_routes = []
    
    for route_name, stops_text in all_raw_routes:
        route_name = route_name.strip()
        stops_list = [s.strip() for s in stops_text.replace('\n', ' ').split(',') if s.strip()]
        
        route_stops = []
        for stop_name in stops_list:
            if stop_name not in unique_stops:
                # Use existing coords if we have them
                coords = existing_stops.get(stop_name, (0, 0))
                unique_stops[stop_name] = {
                    "name": stop_name,
                    "latitude": coords[0],
                    "longitude": coords[1]
                }
            route_stops.append({"name": stop_name})
            
        processed_routes.append({
            "name": route_name,
            "stops": route_stops
        })

    # Geocoding for missing stops
    stops_to_geocode = [s for s in unique_stops.values() if s['latitude'] == 0]
    print(f"Stops needing geocoding: {len(stops_to_geocode)}")
    
    if stops_to_geocode:
        geolocator = Nominatim(user_agent="raasta_karachi_modernizer")
        count = 0
        limit = 50 # Small limit per run
        
        for stop in stops_to_geocode:
            if count >= limit: break
            
            query = f"{stop['name']}, Karachi, Pakistan"
            try:
                location = geolocator.geocode(query, timeout=10)
                if location:
                    stop['latitude'] = location.latitude
                    stop['longitude'] = location.longitude
                    print(f"Found: {stop['name']} -> ({location.latitude}, {location.longitude})")
                else:
                    # Fallback to general Karachi if specific stop fails? No, keep (0,0) for now
                    pass
                time.sleep(1.1) # Rate limit
                count += 1
            except Exception as e:
                print(f"Error geocoding {stop['name']}: {e}")
                time.sleep(2)

    # Final data assembly
    final_data = {
        "stops": list(unique_stops.values()),
        "routes": processed_routes
    }
    
    with open('processed_data.json', 'w', encoding='utf-8') as f:
        json.dump(final_data, f, indent=2)
    
    print(f"Saved {len(final_data['stops'])} stops and {len(final_data['routes'])} routes.")

if __name__ == "__main__":
    process_all_routes()
