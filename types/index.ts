export interface User {
  id: string
  name: string
  email: string
  favorites?: string[]
}

export interface Admin {
  id: string
  name: string
  email: string
  role: 'admin'
}

export interface Bus {
  id: string
  bus_number?: string
  registration_number?: string
  route_id: string
  status: 'active' | 'inactive' | 'maintenance'
  last_updated?: string
  created_at?: string
  routes?: {
    name: string
  }
}

export interface Route {
  id: string
  name: string
  stops?: string[]
  timings?: string[]
  color?: string
  frequency_minutes?: number
  fare?: number
  active?: boolean
}

export interface Stop {
  id: string
  name: string
  latitude: number
  longitude: number
}

export interface Location {
  latitude: number
  longitude: number
}
