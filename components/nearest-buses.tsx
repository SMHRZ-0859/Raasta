'use client'

import { useState } from 'react'

interface BusInfo {
  id: string
  routeNumber: string
  destination: string
  station: string
  status: 'LIVE' | 'SCHEDULED'
  arrivalTime: string
  color: string
}

export default function NearestBuses({ onBusSelect, onViewAll, onNavigate }: { 
  onBusSelect: (bus: BusInfo) => void
  onViewAll: () => void
  onNavigate: (page: string) => void
}) {
  const [buses] = useState<BusInfo[]>([
    {
      id: '1',
      routeNumber: '14-A',
      destination: 'Civic Center',
      station: 'Tower Road',
      status: 'LIVE',
      arrivalTime: '4 min',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      routeNumber: 'G-3',
      destination: 'Clifton P-2',
      station: 'Karsaz',
      status: 'SCHEDULED',
      arrivalTime: '12 min',
      color: 'bg-green-500'
    },
    {
      id: '3',
      routeNumber: 'W-11',
      destination: 'Kemari',
      station: 'M.A Jinnah',
      status: 'LIVE',
      arrivalTime: '8 min',
      color: 'bg-orange-500'
    },
    {
      id: '4',
      routeNumber: 'D-1',
      destination: 'Defence Phase 4',
      station: 'Karsaz',
      status: 'LIVE',
      arrivalTime: '6 min',
      color: 'bg-purple-500'
    },
    {
      id: '5',
      routeNumber: 'C-7',
      destination: 'Clifton Block 2',
      station: 'Tariq Road',
      status: 'SCHEDULED',
      arrivalTime: '15 min',
      color: 'bg-red-500'
    }
  ])

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-40">
      {/* Handle Bar */}
      <div className="flex justify-center pt-2 pb-3">
        <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
      </div>

      {/* Header */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">LIVE UPDATES</h2>
            <p className="text-sm text-gray-600">Nearest Buses</p>
          </div>
          <button 
            onClick={onViewAll}
            className="text-blue-600 text-sm font-medium hover:text-blue-700"
          >
            View all
          </button>
        </div>
      </div>

      {/* Bus List */}
      <div className="px-4 pb-4 space-y-3 max-h-64 overflow-y-auto">
        {buses.map((bus) => (
          <div 
            key={bus.id} 
            className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => onBusSelect(bus)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* Route Number Badge */}
                <div className={`w-10 h-10 ${bus.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                  {bus.routeNumber}
                </div>
                
                {/* Bus Info */}
                <div>
                  <p className="font-semibold text-gray-900">{bus.destination}</p>
                  <p className="text-sm text-gray-600">Station: {bus.station}</p>
                </div>
              </div>
              
              {/* Status & Time */}
              <div className="text-right">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  bus.status === 'LIVE' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {bus.status === 'LIVE' && (
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></div>
                  )}
                  {bus.status}
                </div>
                <p className="text-sm font-medium text-gray-900 mt-1">{bus.arrivalTime}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 bg-white">
        <div className="flex justify-around py-2">
          <button 
            className="flex flex-col items-center py-2 px-3 text-blue-600"
            onClick={() => onNavigate('home')}
          >
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            <span className="text-xs mt-1 font-medium">HOME</span>
          </button>
          
          <button 
            className="flex flex-col items-center py-2 px-3 text-gray-400 hover:text-gray-600"
            onClick={() => onNavigate('routes')}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <span className="text-xs mt-1 font-medium">ROUTES</span>
          </button>
          
          <button 
            className="flex flex-col items-center py-2 px-3 text-gray-400 hover:text-gray-600"
            onClick={() => onNavigate('profile')}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs mt-1 font-medium">PROFILE</span>
          </button>
        </div>
      </div>
    </div>
  )
}
