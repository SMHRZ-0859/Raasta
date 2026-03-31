'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, useMapEvents } from 'react-leaflet'
import { Icon, DivIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

interface MapProps {
  userLocation: { lat: number; lng: number } | null
  dropoffLocation: { lat: number; lng: number } | null
  selectedRoute?: any
  stops?: any[]
  buses?: any[]
  onCenterMap?: () => void
  isChoosingStart?: boolean
  onMapClick?: (lat: number, lng: number) => void
}

function MapEvents({ onMapClick, isChoosingStart }: { onMapClick?: (lat: number, lng: number) => void, isChoosingStart?: boolean }) {
  useMapEvents({
    click(e) {
      if (isChoosingStart && onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng)
      }
    },
  })
  return null
}

function MapUpdater({ location, shouldCenter, selectedRoute }: { location: { lat: number; lng: number } | null, shouldCenter: boolean, selectedRoute?: any }) {
  const map = useMap()

  useEffect(() => {
    if (location && shouldCenter && !selectedRoute) {
      map.setView([location.lat, location.lng], 14) 
    }
  }, [location, map, shouldCenter, selectedRoute])

  useEffect(() => {
    if (selectedRoute && selectedRoute.stops && selectedRoute.stops.length > 0) {
      const coords = selectedRoute.stops
        .map((s: any) => [s.latitude || s.lat, s.longitude || s.lng])
        .filter((c: any) => c[0] !== undefined && c[1] !== undefined);
        
      if (coords.length > 0) {
        map.fitBounds(coords, { padding: [50, 50] })
      }
    }
  }, [selectedRoute, map])

  return null
}

export default function Map({ 
  userLocation, 
  dropoffLocation,
  selectedRoute, 
  stops = [], 
  buses = [], 
  isChoosingStart, 
  onMapClick 
}: MapProps) {
  const [isClient, setIsClient] = useState(false)
  const [shouldCenter, setShouldCenter] = useState(true)
  const [L, setL] = useState<any>(null)

  useEffect(() => {
    setIsClient(true)
    import('leaflet').then((leaflet) => {
      setL(leaflet)
    })
  }, [])

  if (!isClient || !userLocation || !L) {
    return (
      <div className="h-full bg-[#f8f6f2] flex items-center justify-center">
        <div className="text-center flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#1a1512]/10 border-t-[#1a1512] mb-4"></div>
          <p className="text-[#1a1512] font-black uppercase tracking-widest text-[10px] animate-pulse">Initializing map intelligence...</p>
        </div>
      </div>
    )
  }

  const redStopIcon = new L.DivIcon({
    className: 'custom-stop-icon',
    html: `<div style="background-color: #ef4444; width: 10px; height: 10px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);"></div>`,
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  })

  const destIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  })

  const userMarkerIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  })

  const busMarkerIcon = (color: string) => new L.DivIcon({
    className: 'custom-bus-marker',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 8px; display: flex; items-center; justify-center; border: 2px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.2); transform: rotate(45deg);"><div style="transform: rotate(-45deg);"><svg style="width: 14px; height: 14px; color: white;" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg></div></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  })

  // Filter out stops and buses with invalid coordinates
  const validStops = stops.filter(s => (s.latitude || s.lat) && (s.longitude || s.lng))
  const validBuses = buses.filter(b => b.lat && b.lng)

  return (
    <div className={`h-full w-full relative ${isChoosingStart ? 'cursor-crosshair' : ''}`}>
      {isChoosingStart && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-[#1a1512] text-white px-8 py-3 rounded-full shadow-2xl font-black text-[10px] uppercase tracking-widest animate-bounce">
          Tap on map to establish Start Point
        </div>
      )}
      <MapContainer
        center={[userLocation.lat, userLocation.lng]}
        zoom={14}
        className="h-full w-full"
        style={{ height: '100%', width: '100%', zIndex: 1 }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; Studio Raasta'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        <MapUpdater location={userLocation} shouldCenter={shouldCenter} selectedRoute={selectedRoute} />
        <MapEvents onMapClick={onMapClick} isChoosingStart={isChoosingStart} />
        
        {/* User location marker */}
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userMarkerIcon} zIndexOffset={500}>
          <Popup className="premium-popup">
            <div className="text-center font-black uppercase tracking-tighter text-[10px]">Your Origin</div>
          </Popup>
        </Marker>

        {/* Selected Route Polylines */}
        {selectedRoute && selectedRoute.stops && (
          <>
            <Polyline 
              positions={selectedRoute.stops.filter((s: any) => s.lat || s.latitude).map((s: any) => [s.latitude || s.lat, s.longitude || s.lng])} 
              pathOptions={{ color: '#10b981', weight: 8, opacity: 0.2, lineJoin: 'round' }} 
            />
            <Polyline 
              positions={selectedRoute.stops.filter((s: any) => s.lat || s.latitude).map((s: any) => [s.latitude || s.lat, s.longitude || s.lng])} 
              pathOptions={{ color: '#10b981', weight: 4, opacity: 1, lineJoin: 'round' }} 
              className="animate-pulse"
            />
          </>
        )}

        {/* Destination Marker */}
        {dropoffLocation && (
          <Marker position={[dropoffLocation.lat, dropoffLocation.lng]} icon={destIcon} zIndexOffset={1000}>
            <Popup className="premium-popup">
              <div className="text-center font-black uppercase tracking-tighter text-[10px]">Drop Off Point</div>
            </Popup>
          </Marker>
        )}

        {/* Bus stops - Only show ALL if no route selected, otherwise show route stops */}
        {(!selectedRoute ? validStops : selectedRoute.stops.filter((s: any) => s.lat || s.latitude)).map((stop: any, idx: number) => (
          <Marker 
            key={stop.id || `stop-${idx}`} 
            position={[stop.latitude || stop.lat, stop.longitude || stop.lng]} 
            icon={redStopIcon}
          >
            <Popup className="premium-popup">
              <div className="text-center p-2 min-w-[140px]">
                <p className="font-black text-[#1a1512] text-[10px] uppercase tracking-widest">{stop.name}</p>
                <p className="text-[10px] opacity-40 uppercase font-bold mb-3 tracking-tighter">Karachi Stop</p>
                <button className="w-full bg-[#1a1512] text-white px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-md">
                   Station Intelligence
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Live Buses Markers */}
        {validBuses.map((bus) => (
          <Marker 
            key={bus.id} 
            position={[bus.lat, bus.lng]} 
            icon={busMarkerIcon(bus.color || '#10b981')}
            zIndexOffset={800}
          >
            <Popup className="premium-popup">
              <div className="text-center p-2">
                 <p className="font-black text-[#1a1512] text-sm uppercase">Route {bus.routeNumber}</p>
                 <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-1">Live Tracker</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Modern Center Map Button */}
      <div className="absolute right-6 bottom-32 z-[1000] flex flex-col gap-3">
        <button 
          onClick={() => setShouldCenter(true)}
          className="h-14 w-14 bg-white rounded-2xl shadow-2xl border border-[#1a1512]/5 flex items-center justify-center text-[#1a1512] hover:text-emerald-500 transition-all hover:scale-110 active:scale-95 group"
          title="Origin Lock"
        >
          <svg className="h-6 w-6 group-hover:animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
