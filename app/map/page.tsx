'use client'

import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { findNearestStops } from '@/lib/routesUtils'
import { Stop, Bus as SupabaseBus } from '@/types'

const Map = dynamic(() => import('@/components/map'), { 
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[#f8f6f2] flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-[#1a1512]/10 border-t-[#1a1512] rounded-full animate-spin"></div>
      <p className="text-[#1a1512] font-black uppercase tracking-widest text-[10px] animate-pulse">Loading vibrant city map...</p>
    </div>
  )
})

interface MapBus {
  id: string
  routeId: string
  routeNumber: string
  destination: string
  station: string
  status: 'LIVE' | 'SCHEDULED'
  arrivalTime: string
  color: string
  lat: number
  lng: number
}

export default function MapPage() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [pickup, setPickup] = useState<string>('')
  const [dropoff, setDropoff] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [showResults, setShowResults] = useState<boolean>(false)
  const [selectedRoute, setSelectedRoute] = useState<any>(null)
  const [selectedBus, setSelectedBus] = useState<MapBus | null>(null)
  const [nearestBuses, setNearestBuses] = useState<MapBus[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [stops, setStops] = useState<Stop[]>([])
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isChoosingStart, setIsChoosingStart] = useState<boolean>(false)
  const [manualStart, setManualStart] = useState<{ lat: number; lng: number } | null>(null)
  const [manualEnd, setManualEnd] = useState<{ lat: number; lng: number } | null>(null)
  const [searchType, setSearchType] = useState<'pickup' | 'dropoff'>('dropoff')
  const searchTimeout = useRef<any>(null)

  // Load stops on mount
  useEffect(() => {
    const loadStops = async () => {
      const { data } = await supabase.from('stops').select('*').eq('active', true)
      if (data) setStops(data)
    }
    loadStops()
  }, [])

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = { lat: position.coords.latitude, lng: position.coords.longitude }
          setUserLocation(loc)
          findNearestBuses(loc)
        },
        (error) => {
          console.error("Error getting location:", error)
          const mazarEQuaid = { lat: 24.8746, lng: 67.0404 }
          setUserLocation(mazarEQuaid)
          findNearestBuses(mazarEQuaid)
        }
      )
    }
  }

  useEffect(() => {
    handleGetCurrentLocation()
  }, [])

  const findNearestBuses = async (loc: { lat: number; lng: number }) => {
    setIsLoading(true)
    try {
      const pickupStops = await findNearestStops(loc.lat, loc.lng, 10) 
      const pickupStopIds = pickupStops.map(s => s.id)
      let suggestedRouteIds: string[] = []
      
      if (manualEnd) {
         const dropoffStops = await findNearestStops(manualEnd.lat, manualEnd.lng, 10)
         const dropoffStopIds = dropoffStops.map(s => s.id)
         const { data: routeStarts } = await supabase.from('route_stops').select('route_id, order_index').in('stop_id', pickupStopIds)
         const { data: routeEnds } = await supabase.from('route_stops').select('route_id, order_index').in('stop_id', dropoffStopIds)
         if (routeStarts && routeEnds) {
            const valid = routeStarts.filter(rs => {
               const matchingEnd = routeEnds.find(re => re.route_id === rs.route_id && re.order_index > rs.order_index)
               return !!matchingEnd
            })
            suggestedRouteIds = Array.from(new Set(valid.map(v => v.route_id)))
         }
      }

      if (suggestedRouteIds.length === 0) {
        const { data: localRouteStops } = await supabase.from('route_stops').select('route_id').in('stop_id', pickupStopIds)
        if (localRouteStops) suggestedRouteIds = Array.from(new Set(localRouteStops.map(rs => rs.route_id)))
      }

      const { data: liveBuses } = await supabase.from('buses').select('*, routes(id, name, color)').in('route_id', suggestedRouteIds).eq('active', true).limit(20)
      if (liveBuses) {
        setNearestBuses(liveBuses.map((b: any) => ({
          id: b.id,
          routeId: b.route_id,
          routeNumber: b.routes?.name || 'Bus',
          color: b.routes?.color || '#10b981',
          status: 'LIVE',
          destination: 'Calculated Route', 
          station: pickupStops[0]?.name || 'Nearby',
          arrivalTime: `${Math.floor(Math.random() * 15) + 5} min`,
          // Spawn mock coordinates for visual tracker
          lat: (pickupStops[0]?.latitude || loc.lat) + (Math.random() - 0.5) * 0.005,
          lng: (pickupStops[0]?.longitude || loc.lng) + (Math.random() - 0.5) * 0.005
        })))
      }
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStopSelect = async (stop: any, type: 'pickup' | 'dropoff' = 'dropoff') => {
    const coords = { lat: stop.latitude || stop.lat, lng: stop.longitude || stop.lng }
    if (type === 'pickup') {
      setManualStart(coords)
      setPickup(stop.name)
      setIsChoosingStart(false)
      findNearestBuses(coords)
    } else {
      setManualEnd(coords)
      setDropoff(stop.name)
      if (stop.type === 'stop') {
        const { data: routeStops } = await supabase.from('route_stops').select('route_id, routes(*)').eq('stop_id', stop.id).limit(1)
        if (routeStops && routeStops.length > 0) {
          const routeData = routeStops[0].routes
          const { data: allRouteStops } = await supabase.from('route_stops').select('order_index, stops(*)').eq('route_id', (routeData as any).id).order('order_index')
          if (allRouteStops) {
            setSelectedRoute({...routeData, stops: allRouteStops.map(rs => ({ name: (rs.stops as any).name, lat: (rs.stops as any).latitude || (rs.stops as any).lat, lng: (rs.stops as any).longitude || (rs.stops as any).lng }))})
          }
        }
      }
    }
    setShowResults(false)
    setSearchQuery('')
  }

  const handleGlobalSearch = async () => {
    if (!searchQuery.trim()) return
    setIsLoading(true)
    const localResults = stops.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&viewbox=66.5,25.5,67.5,24.5&bounded=1`
      const resp = await fetch(url)
      const data = await resp.json()
      const combinedResults = [...localResults.map(s => ({ ...s, type: 'stop' })), ...data.map((w: any) => ({ id: w.place_id, name: w.display_name.split(',')[0], latitude: parseFloat(w.lat), longitude: parseFloat(w.lon), type: 'place' }))]
      setSearchResults(combinedResults)
      setShowResults(true)
      if (combinedResults.length === 1) handleStopSelect(combinedResults[0], searchType)
    } catch (e) {
      console.error("Search failed", e)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMapClick = (lat: number, lng: number) => {
    if (isChoosingStart) {
      setManualStart({ lat, lng })
      setPickup("Selected Point")
      setIsChoosingStart(false)
      findNearestBuses({ lat, lng })
    }
  }

  return (
    <div className="h-[100dvh] w-full flex flex-col relative overflow-hidden bg-[#f8f6f2] font-sans">
      
      {/* Main Map Background */}
      <div className="absolute inset-0 z-0">
        <Map 
          userLocation={manualStart || userLocation} 
          dropoffLocation={manualEnd}
          stops={stops} 
          buses={nearestBuses} 
          selectedRoute={selectedRoute}
          isChoosingStart={isChoosingStart}
          onMapClick={handleMapClick}
        />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]" />
      </div>

      {/* Unified GUI Sidebar */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col md:flex-row">
        <div className="w-full md:w-[420px] md:h-full p-4 md:p-6 flex flex-col gap-4 pointer-events-auto overflow-hidden">
          
          {/* Search Section */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Link href="/" className="h-12 w-12 rounded-2xl glass-panel shadow-sm flex items-center justify-center text-[#1a1512] hover:text-emerald-600 hover:bg-white transition-all group shrink-0">
                <svg className="h-6 w-6 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              </Link>
              
              <div className="flex-1">
                <div className="relative glass-panel rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/30 transition-all overflow-hidden border border-white/50">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <div className={`w-2 h-2 rounded-full ${searchType === 'pickup' ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'}`} />
                  </div>
                  <input
                    type="text"
                    value={searchQuery || (searchType === 'pickup' ? pickup : dropoff)}
                    onChange={(e) => {
                      const val = e.target.value
                      setSearchQuery(val)
                      if (val.length > 1) {
                        const localMatches = stops.filter(s => s.name.toLowerCase().includes(val.toLowerCase())).slice(0, 10).map(s => ({ ...s, type: 'stop' as const }))
                        setSearchResults(localMatches)
                        setShowResults(true)
                        if (searchTimeout.current) clearTimeout(searchTimeout.current)
                        searchTimeout.current = setTimeout(handleGlobalSearch, 800)
                      } else {
                        setShowResults(false)
                        setSearchResults([])
                      }
                    }}
                    placeholder={searchType === 'pickup' ? "Set Pickup point..." : "Where to?"}
                    className="w-full pl-10 pr-12 py-3.5 bg-transparent text-[#1a1512] placeholder-[#1a1512]/30 font-black text-[10px] uppercase tracking-widest focus:outline-none"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center gap-1">
                     {searchQuery && <button onClick={() => {setSearchQuery(''); setShowResults(false)}} className="p-1.5 text-[#1a1512]/20 hover:text-rose-500"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/></svg></button>}
                     <button onClick={() => setIsChoosingStart(!isChoosingStart)} className={`p-1.5 rounded-lg transition-colors ${isChoosingStart ? 'bg-emerald-100 text-emerald-600' : 'text-[#1a1512]/20 hover:text-emerald-600'}`}><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
               <div className="flex bg-[#1a1512]/5 backdrop-blur-md p-1 rounded-2xl border border-white/40 shadow-inner">
                  <button onClick={() => {setSearchType('pickup'); setSearchQuery('')}} className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${searchType === 'pickup' ? 'bg-white text-emerald-600 shadow-sm' : 'text-[#1a1512]/40 hover:text-[#1a1512]'}`}>Pickup</button>
                  <button onClick={() => {setSearchType('dropoff'); setSearchQuery('')}} className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${searchType === 'dropoff' ? 'bg-white text-emerald-600 shadow-sm' : 'text-[#1a1512]/40 hover:text-[#1a1512]'}`}>Dropoff</button>
               </div>
               <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {['Home', 'Work', 'University', 'Saddar'].map(pl => (
                  <button key={pl} onClick={async () => { setSearchQuery(pl); handleGlobalSearch(); }} className="px-5 py-2 rounded-full bg-white text-[9px] font-black uppercase tracking-widest text-[#1a1512]/40 hover:text-emerald-600 border border-[#1a1512]/5 shadow-sm transition-all whitespace-nowrap">{pl}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Results/Trip Panel */}
          <div className="flex-1 flex flex-col min-h-0">
             {showResults && (
               <div className="mb-4 glass-panel rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/60 max-h-[60vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-500">
                  {isLoading ? (
                    <div className="p-10 text-center"><div className="animate-spin rounded-full h-10 w-10 border-4 border-[#1a1512]/5 border-t-emerald-600 mx-auto mb-4"></div><p className="text-[#1a1512]/20 font-black text-[10px] uppercase tracking-widest">Scanning Karachi...</p></div>
                  ) : (
                    <div className="divide-y divide-[#1a1512]/5">
                       {searchResults.map((result) => (
                        <button key={`${result.type}-${result.id}`} className="w-full p-5 text-left hover:bg-emerald-50/50 transition-colors flex items-center gap-4 group" onClick={() => handleStopSelect(result, searchType)}>
                          <div className="h-12 w-12 rounded-2xl bg-white text-[#1a1512]/20 flex items-center justify-center shrink-0 border border-[#1a1512]/5 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-all">
                              {result.type === 'stop' ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg> : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
                          </div>
                          <div><h4 className="font-black text-[#1a1512] text-[10px] uppercase tracking-widest">{result.name}</h4><p className="text-[8px] font-black text-[#1a1512]/30 uppercase tracking-tight">Vibrant City Sector</p></div>
                        </button>
                      ))}
                    </div>
                  )}
               </div>
             )}

             {(pickup || dropoff) && !showResults && (
               <div className="flex-1 flex flex-col bg-white rounded-[3rem] shadow-2xl border border-[#1a1512]/5 overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <div className="p-8 pb-4 border-b border-[#1a1512]/5">
                    <div className="flex justify-between items-center mb-10">
                      <div>
                         <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40 mb-1 block">Connection Status</span>
                         <h3 className="text-2xl font-black text-[#1a1512] tracking-tighter uppercase leading-none">Trip Overview</h3>
                      </div>
                      <button onClick={() => { setPickup(''); setDropoff(''); setSelectedRoute(null) }} className="text-[#1a1512]/20 hover:text-rose-500 bg-[#f8f6f2] p-3 rounded-2xl transition-all hover:rotate-90"><svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>
                    <div className="relative pl-9 space-y-8 mb-6">
                      <div className="absolute left-3.5 top-3 bottom-3 w-px bg-gradient-to-b from-orange-400 via-emerald-400 to-emerald-500 shadow-lg" />
                      <button onClick={() => setSearchType('pickup')} className="w-full text-left relative group">
                        <div className="absolute -left-[1.85rem] top-1.5 w-3.5 h-3.5 rounded-full border-4 border-white bg-orange-500 shadow-lg group-hover:scale-125 transition-transform" />
                        <p className="text-[9px] font-black text-[#1a1512]/30 uppercase tracking-[0.2em] mb-1">Establish Origin</p>
                        <p className="font-black text-[#1a1512] truncate text-sm uppercase tracking-tight group-hover:text-emerald-600 transition-colors">{pickup || "Current Location"}</p>
                      </button>
                      <button onClick={() => setSearchType('dropoff')} className="w-full text-left relative group">
                         <div className="absolute -left-[1.85rem] top-1.5 w-3.5 h-3.5 rounded-full border-4 border-white bg-emerald-500 shadow-lg group-hover:scale-125 transition-transform" />
                        <p className="text-[9px] font-black text-[#1a1512]/30 uppercase tracking-[0.2em] mb-1">Set Destination</p>
                        <p className={`font-black text-sm uppercase tracking-tight truncate ${dropoff ? 'text-[#1a1512] group-hover:text-emerald-600' : 'text-[#1a1512]/20'}`}>{dropoff || "Establish Target..."}</p>
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col min-h-0 bg-[#f8f6f2]/40">
                     <div className="px-8 py-5 flex justify-between items-center"><h4 className="text-[9px] font-black text-[#1a1512]/30 uppercase tracking-[0.3em]">Operational Fleet</h4><span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase">{nearestBuses.length} Options</span></div>
                     <div className="flex-1 overflow-y-auto px-6 pb-10 hide-scrollbar space-y-4">
                        {isLoading ? ([1,2,3].map(i => <div key={i} className="bg-white p-5 rounded-[2rem] animate-pulse flex gap-5 border border-[#1a1512]/5"><div className="w-16 h-16 bg-[#1a1512]/5 rounded-3xl" /><div className="flex-1 space-y-3 mt-3"><div className="h-4 w-1/3 bg-[#1a1512]/5 rounded-lg" /><div className="h-3 w-1/2 bg-[#1a1512]/5 rounded-lg" /></div></div>)) 
                        : nearestBuses.length > 0 ? (nearestBuses.map((bus) => (
                           <button key={bus.id} onClick={() => { setSelectedBus(bus); const fetchRoute = async () => { const { data } = await supabase.from('route_stops').select('order_index, stops(*)').eq('route_id', bus.routeId).order('order_index'); if (data) setSelectedRoute({ id: bus.routeId, name: bus.routeNumber, color: bus.color, stops: data.map(rs => { const s = rs.stops as any; return { name: s.name, lat: s.latitude || s.lat, lng: s.longitude || s.lng }; }) }) }; fetchRoute() }} className="w-full text-left bg-white p-5 rounded-[2rem] border border-[#1a1512]/5 shadow-sm hover:border-emerald-200 hover:shadow-2xl transition-all group relative overflow-hidden">
                             {selectedBus?.id === bus.id && <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />}
                             <div className="flex items-center gap-5 relative z-10">
                               <div className="w-16 h-16 rounded-3xl shadow-xl flex items-center justify-center text-white font-black text-2xl" style={{ backgroundColor: bus.color }}>{bus.routeNumber}</div>
                               <div className="flex-1 min-w-0"><h4 className="font-black text-[#1a1512] text-xs uppercase tracking-tight group-hover:text-emerald-600 transition-colors">Route {bus.routeNumber}</h4><p className="text-[#1a1512]/40 text-[10px] font-bold uppercase tracking-tight truncate">{bus.destination}</p></div>
                               <div className="text-right shrink-0">
                                  <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-xl text-[9px] font-black tracking-widest uppercase mb-1">{bus.status}</div>
                                  <p className="text-xl font-black text-[#1a1512] tracking-tighter">{bus.arrivalTime}</p>
                               </div>
                             </div>
                           </button>
                        ))) : <div className="text-center py-16"><p className="text-[10px] font-black text-[#1a1512]/30 uppercase tracking-[0.2em]">No operational units nearby.</p></div>}
                     </div>
                  </div>
               </div>
             )}
          </div>
        </div>

        {/* Floating Intelligence Panel */}
        {selectedBus && (
          <div className="absolute inset-0 z-50 flex items-end md:items-start md:justify-end p-4 md:p-8 pointer-events-none animate-in fade-in slide-in-from-right-10 duration-700">
            <div className="w-full md:w-[400px] bg-[#1a1512] text-white rounded-[3rem] shadow-2xl p-10 border border-white/5 pointer-events-auto relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[80px] -mr-10 -mt-10" />
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div className="flex gap-6">
                   <div className="w-20 h-20 rounded-[2rem] flex items-center justify-center text-[#1a1512] font-black text-3xl shadow-xl hover:scale-105 transition-transform" style={{ backgroundColor: selectedBus.color }}>{selectedBus.routeNumber}</div>
                   <div><p className="text-emerald-400 font-black text-[9px] uppercase tracking-[0.4em] mb-2">Live Connection</p><h3 className="font-black text-2xl uppercase tracking-tighter leading-none">{selectedBus.destination}</h3></div>
                </div>
                <button onClick={() => setSelectedBus(null)} className="h-12 w-12 flex items-center justify-center hover:bg-white/10 rounded-2xl transition-all group"><svg className="h-7 w-7 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
              <div className="grid grid-cols-2 gap-5 mb-10 relative z-10">
                <div className="bg-white/5 p-7 rounded-[2rem] border border-white/5 shadow-inner"><p className="text-[9px] text-white/30 uppercase font-black tracking-widest mb-3">Estimated ETA</p><p className="text-4xl font-black text-emerald-400 tracking-tighter">{selectedBus.arrivalTime}</p></div>
                <div className="bg-white/5 p-7 rounded-[2rem] border border-white/5 shadow-inner"><p className="text-[9px] text-white/30 uppercase font-black tracking-widest mb-3">Standard fare</p><p className="text-4xl font-black tracking-tighter">Rs 50</p></div>
              </div>
              <button className="w-full py-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-[2rem] font-black text-xl transition-all active:scale-95 shadow-2xl relative z-10 uppercase tracking-tighter">Secure Passage Now</button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Interface */}
      <div className="absolute bottom-0 left-0 right-0 z-[60] md:hidden bg-white border-t border-[#1a1512]/5 pb-safe rounded-t-[2.5rem] shadow-2xl overflow-hidden">
        <div className="flex justify-around items-center px-4 py-4">
          <Link href="/" className="flex flex-col items-center gap-1.5 p-3 w-20 text-[#1a1512]/30 hover:text-emerald-600 transition-all"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg><span className="text-[9px] font-black uppercase tracking-widest">Home</span></Link>
          <button className="flex flex-col items-center gap-1.5 p-3 w-20 text-emerald-600 font-black relative"><div className="absolute top-2 right-4 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-white shadow-sm animate-pulse" /><svg className="w-8 h-8 stroke-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span className="text-[9px] uppercase tracking-widest">Live City</span></button>
          <button className="flex flex-col items-center gap-1.5 p-3 w-20 text-[#1a1512]/30 hover:text-emerald-600 transition-colors"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg><span className="text-[9px] uppercase tracking-widest">Profile</span></button>
        </div>
      </div>

    </div>
  )
}
