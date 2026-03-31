import { supabase } from './supabase'
import { Stop, Route, Bus } from '../types'

export interface RouteSegment {
  from: Stop
  to: Stop
  bus: Bus
  estimatedTime: number
  distance: number
}

export interface RoutePlan {
  segments: RouteSegment[]
  totalTime: number
  totalDistance: number
  transfers: number
}

// Haversine formula to calculate distance between two points
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

// Find nearest stops to a given location
export async function findNearestStops(lat: number, lon: number, maxDistance: number = 2): Promise<Stop[]> {
  try {
    const { data: stops, error } = await supabase
      .from('stops')
      .select('*')
      .eq('active', true)

    if (error) throw error

    const stopsWithDistance = (stops || []).map(stop => ({
      ...stop,
      distance: calculateDistance(lat, lon, stop.latitude, stop.longitude)
    }))

    return stopsWithDistance
      .filter(stop => stop.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5)
  } catch (error) {
    console.error('Error finding nearest stops:', error)
    return []
  }
}

// Find routes that go through a specific stop
export async function findRoutesThroughStop(stopId: string): Promise<Route[]> {
  try {
    const { data, error } = await supabase
      .from('route_stops')
      .select(`
        routes!inner(
          id,
          name,
          color,
          frequency_minutes,
          fare,
          active
        )
      `)
      .eq('stop_id', stopId)
      .eq('routes.active', true)

    if (error) throw error

    return (data?.map(item => item.routes) as unknown as Route[]) || []
  } catch (error) {
    console.error('Error finding routes through stop:', error)
    return []
  }
}

// Get all stops for a route in order
export async function getRouteStops(routeId: string): Promise<Stop[]> {
  try {
    const { data, error } = await supabase
      .from('route_stops')
      .select(`
        stops!inner(
          id,
          name,
          latitude,
          longitude,
          active
        ),
        order_index
      `)
      .eq('route_id', routeId)
      .eq('stops.active', true)
      .order('order_index')

    if (error) throw error

    return (data?.map(item => item.stops) as unknown as Stop[]) || []
  } catch (error) {
    console.error('Error getting route stops:', error)
    return []
  }
}

// Find buses currently on a route
export async function getBusesOnRoute(routeId: string): Promise<Bus[]> {
  try {
    const { data, error } = await supabase
      .from('buses')
      .select('*')
      .eq('route_id', routeId)
      .eq('active', true)

    if (error) throw error

    return data || []
  } catch (error) {
    console.error('Error getting buses on route:', error)
    return []
  }
}

// Simple route planning (finds direct routes first, then suggests transfers)
export async function planRoute(
  fromLat: number, 
  fromLon: number, 
  toLat: number, 
  toLon: number
): Promise<RoutePlan[]> {
  try {
    // Find nearest stops to start and end points
    const [fromStops, toStops] = await Promise.all([
      findNearestStops(fromLat, fromLon),
      findNearestStops(toLat, toLon)
    ])

    if (fromStops.length === 0 || toStops.length === 0) {
      return []
    }

    // Try to find direct routes first
    const directRoutes: RoutePlan[] = []

    for (const fromStop of fromStops.slice(0, 3)) {
      for (const toStop of toStops.slice(0, 3)) {
        const routes = await findRoutesThroughStop(fromStop.id)
        
        for (const route of routes) {
          const routeStops = await getRouteStops(route.id)
          const fromIndex = routeStops.findIndex(s => s.id === fromStop.id)
          const toIndex = routeStops.findIndex(s => s.id === toStop.id)
          
          if (fromIndex !== -1 && toIndex !== -1 && fromIndex < toIndex) {
            // Found a direct route
            const distance = calculateDistance(fromStop.latitude, fromStop.longitude, toStop.latitude, toStop.longitude)
            const estimatedTime = (toIndex - fromIndex) * (route.frequency_minutes || 15) // Rough estimate
            
            const buses = await getBusesOnRoute(route.id)
            const nearestBus = buses[0] // Simplified - would normally find closest bus

            directRoutes.push({
              segments: [{
                from: fromStop,
                to: toStop,
                bus: nearestBus || { id: '', bus_number: 'Unknown', route_id: route.id, status: 'active' },
                estimatedTime,
                distance
              }],
              totalTime: estimatedTime,
              totalDistance: distance,
              transfers: 0
            })
          }
        }
      }
    }

    // Sort by total time
    return directRoutes.sort((a, b) => a.totalTime - b.totalTime)
  } catch (error) {
    console.error('Error planning route:', error)
    return []
  }
}

// Estimate arrival time at a stop for a specific bus
export function estimateArrivalTime(
  busLocation: { lat: number; lon: number },
  stopLocation: { lat: number; lon: number },
  busSpeed: number = 30 // km/h average city bus speed
): number {
  const distance = calculateDistance(
    busLocation.lat, 
    busLocation.lon, 
    stopLocation.lat, 
    stopLocation.lon
  )
  
  // Convert distance to time in minutes
  return (distance / busSpeed) * 60
}
