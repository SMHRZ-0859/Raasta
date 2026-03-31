'use client'

import { useState } from 'react'

interface RoutePlannerProps {
  onRouteSearch: (pickup: string, dropoff: string) => void
}

export default function RoutePlanner({ onRouteSearch }: RoutePlannerProps) {
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const stops = [
    'Karachi Bus Station',
    'Clifton Bus Stop',
    'Saddar Bus Terminal',
    'Defence Bus Stop',
    'Gulshan-e-Iqbal',
    'Tariq Road',
    'Korangi Bus Stop',
    'North Nazimabad'
  ]

  const handleSearch = async () => {
    if (!pickup || !dropoff) {
      alert('Please select both pickup and drop-off locations')
      return
    }

    setIsSearching(true)
    await onRouteSearch(pickup, dropoff)
    setIsSearching(false)
  }

  const handleSwap = () => {
    const temp = pickup
    setPickup(dropoff)
    setDropoff(temp)
  }

  return (
    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 w-80 z-10">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">🗺️ Plan Your Route</h3>
      
      <div className="space-y-4">
        {/* Pickup Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            📍 Pickup Location
          </label>
          <select
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select pickup point</option>
            {stops.map((stop) => (
              <option key={stop} value={stop}>{stop}</option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            title="Swap pickup and drop-off"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        {/* Drop-off Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🎯 Drop-off Location
          </label>
          <select
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select drop-off point</option>
            {stops.map((stop) => (
              <option key={stop} value={stop}>{stop}</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={isSearching || !pickup || !dropoff}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSearching ? '🔍 Searching Routes...' : '🚌 Find Routes'}
        </button>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => { setPickup('Current Location'); setDropoff('') }}
            className="text-sm bg-gray-100 text-gray-700 py-1 px-2 rounded hover:bg-gray-200"
          >
            📍 Use My Location
          </button>
          <button
            onClick={() => { setPickup(''); setDropoff(''); }}
            className="text-sm bg-gray-100 text-gray-700 py-1 px-2 rounded hover:bg-gray-200"
          >
            🔄 Clear
          </button>
        </div>
      </div>
    </div>
  )
}
