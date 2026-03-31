'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Bus, Map, MapPin, Users, Menu, X, Bell, Search, LogOut } from 'lucide-react'

// Temporary bypass for demo
const DEMO_MODE = true

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  const user = { profile: { name: 'Admin User' } } 

  const menuItems = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/buses', label: 'Buses', icon: Bus },
    { href: '/dashboard/routes', label: 'Routes', icon: Map },
    { href: '/dashboard/stops', label: 'Stops', icon: MapPin },
    { href: '/dashboard/users', label: 'Users', icon: Users },
  ]

  return (
    <div className="min-h-screen bg-[#f8f6f2] flex font-sans text-[#1a1512]">
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-[#1a1512]/5 transform transition-all duration-500 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-24 px-8 border-b border-[#1a1512]/5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#1a1512] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                 <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-black tracking-[0.3em] uppercase opacity-40 leading-tight">Studio</span>
                <span className="text-lg font-black tracking-tighter uppercase leading-tight">Raasta</span>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#1a1512]/30 hover:text-[#1a1512]">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto overflow-x-hidden py-10 px-4">
            <p className="px-6 text-[10px] font-black text-[#1a1512]/30 uppercase tracking-[0.3em] mb-6">
              Console Menu
            </p>
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex items-center px-6 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.1em] transition-all duration-300
                      ${isActive 
                        ? 'bg-[#1a1512] text-white shadow-xl translate-x-1' 
                        : 'text-[#1a1512]/60 hover:bg-[#1a1512]/5 hover:text-[#1a1512]'
                      }
                    `}
                  >
                    <item.icon className={`w-4 h-4 mr-4 ${isActive ? 'text-white' : 'opacity-40'}`} />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="p-6 border-t border-[#1a1512]/5">
            <div className="flex items-center p-4 rounded-3xl bg-[#f8f6f2] hover:bg-[#1a1512]/5 transition-all cursor-pointer group border border-[#1a1512]/5">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-[#1a1512] flex items-center justify-center text-white font-black text-xs shadow-md">
                  {user?.profile?.name?.[0]?.toUpperCase() || 'A'}
                </div>
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <p className="text-[10px] font-black text-[#1a1512] truncate uppercase tracking-widest">{user?.profile?.name}</p>
                <p className="text-[8px] text-[#1a1512]/40 font-black uppercase tracking-[0.2em] mt-0.5">Admin Level</p>
              </div>
              <LogOut className="w-4 h-4 text-[#1a1512]/30 hover:text-rose-500 transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-24 flex items-center justify-between px-8 lg:px-12 z-30">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#1a1512]/50 hover:text-[#1a1512] lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="hidden lg:flex items-center bg-white border border-[#1a1512]/5 rounded-2xl px-6 py-3 shadow-sm focus-within:ring-2 focus-within:ring-[#1a1512]/5 transition-all w-[500px]">
              <Search className="w-4 h-4 text-[#1a1512]/20 mr-4" />
              <input 
                type="text" 
                placeholder="DISCOVER RESOURCES..." 
                className="bg-transparent border-none outline-none text-[10px] font-black tracking-widest w-full text-[#1a1512] placeholder:text-[#1a1512]/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-3 text-[#1a1512]/30 hover:text-[#1a1512] rounded-2xl bg-white border border-[#1a1512]/5 shadow-sm transition-all">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-orange-500 border-2 border-white shadow-sm" />
            </button>
            <div className="h-8 w-px bg-[#1a1512]/5 hidden sm:block"></div>
            <Link href="/map" className="hidden sm:flex btn-primary !py-3 !px-6 !text-[9px] shadow-sm" target="_blank">
              Launch Intelligence Map
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-8 lg:px-12 pb-12">
          {children}
        </main>
      </div>
    </div>
  )
}
