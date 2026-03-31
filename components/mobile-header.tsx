'use client'

import { useState } from 'react'

export default function MobileHeader({ onSearch, onQuickAction }: { 
  onSearch: (query: string) => void
  onQuickAction: (action: string) => void 
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true)
      onSearch(searchQuery)
      setTimeout(() => setIsSearching(false), 1000)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 relative z-50">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-3">
        <button className="p-2">
          <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <h1 className="text-lg font-bold text-gray-900">Raasta Karachi</h1>
        
        <button className="p-2">
          <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Where are you going?"
          className="block w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button 
          onClick={handleSearch}
          disabled={isSearching}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          {isSearching ? (
            <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
          ) : (
            <svg className="h-5 w-5 text-blue-600 hover:text-blue-700 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex gap-2">
        <button 
          onClick={() => onQuickAction('home')}
          className="flex-1 bg-blue-100 text-blue-700 py-2 px-3 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
        >
          🏠 Home
        </button>
        <button 
          onClick={() => onQuickAction('work')}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          🏢 Work
        </button>
        <button 
          onClick={() => onQuickAction('add')}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          ➕ Add
        </button>
      </div>
    </div>
  )
}
