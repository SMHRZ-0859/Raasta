'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Bus, Map, MapPin, Users, TrendingUp, TrendingDown, Plus, Activity, Clock } from 'lucide-react'

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    buses: 0,
    routes: 0,
    stops: 0,
    users: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [busesCount, routesCount, stopsCount, usersCount] = await Promise.all([
          supabase.from('buses').select('id', { count: 'exact' }),
          supabase.from('routes').select('id', { count: 'exact' }),
          supabase.from('stops').select('id', { count: 'exact' }),
          supabase.from('users').select('id', { count: 'exact' }),
        ])

        setStats({
          buses: busesCount.count || 24, // Mock minimums for UI if empty
          routes: routesCount.count || 8,
          stops: stopsCount.count || 42,
          users: usersCount.count || 128,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="p-6 lg:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-200/60 shadow-sm animate-pulse">
              <div className="h-10 w-10 bg-slate-200 rounded-xl mb-4"></div>
              <div className="h-8 bg-slate-200 rounded-md w-1/2 mb-2"></div>
              <div className="h-4 bg-slate-200 rounded-md w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Buses',
      value: stats.buses,
      icon: Bus,
      color: 'bg-emerald-500',
      bgClass: 'from-emerald-400 to-emerald-600',
      textClass: 'text-emerald-600',
      change: '+12%',
      changeType: 'positive',
    },
    {
      title: 'Active Routes',
      value: stats.routes,
      icon: Map,
      color: 'bg-brand-500',
      bgClass: 'from-brand-400 to-brand-600',
      textClass: 'text-brand-600',
      change: '+3 new',
      changeType: 'positive',
    },
    {
      title: 'Bus Stops',
      value: stats.stops,
      icon: MapPin,
      color: 'bg-amber-500',
      bgClass: 'from-amber-400 to-amber-600',
      textClass: 'text-amber-600',
      change: 'Active',
      changeType: 'neutral',
    },
    {
      title: 'Registered Users',
      value: stats.users,
      icon: Users,
      color: 'bg-indigo-500',
      bgClass: 'from-indigo-400 to-indigo-600',
      textClass: 'text-indigo-600',
      change: '+15%',
      changeType: 'positive',
    },
  ]

  return (
    <div className="p-6 lg:px-10 pb-20 animate-fade-in max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1 font-medium">Welcome to the Raasta admin system. Here's what's happening today.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-medium rounded-xl shadow-sm transition-all focus:ring-2 focus:ring-brand-500">
            <Clock className="w-4 h-4 mr-2 text-slate-400" />
            Last 30 Days
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((stat, index) => (
          <div key={index} className="glass-panel group hover:-translate-y-1 transition-all duration-300 border border-slate-200/50 p-6 rounded-2xl relative overflow-hidden">
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br ${stat.bgClass} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}></div>
            
            <div className="flex items-start justify-between mb-4 relative z-10">
              <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${stat.bgClass} shadow-md`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center text-sm font-bold bg-white px-2.5 py-1 rounded-full shadow-sm border border-slate-100 ${
                stat.changeType === 'positive' ? 'text-emerald-600' : 'text-slate-600'
              }`}>
                {stat.changeType === 'positive' && <TrendingUp className="w-3.5 h-3.5 mr-1" />}
                {stat.change}
              </div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-1">{stat.value.toLocaleString()}</h3>
              <p className="text-slate-500 font-medium text-sm">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass-panel border border-slate-200/60 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <Activity className="w-5 h-5 mr-3 text-brand-500" />
              System Activity
            </h2>
            <button className="text-sm font-bold text-brand-600 hover:text-brand-700">View All</button>
          </div>
          
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {/* Activity Items */}
            {[
              { id: 1, title: 'Route Added', desc: 'Gulshan to Clifton updated', time: '2 hours ago', icon: Map, color: 'text-brand-600', bg: 'bg-brand-100 border-brand-200' },
              { id: 2, title: 'Bus Status Changed', desc: 'KTC-123 is now in maintenance', time: '5 hours ago', icon: Bus, color: 'text-amber-600', bg: 'bg-amber-100 border-amber-200' },
              { id: 3, title: 'New User Registration', desc: 'Ahmed signed up', time: '1 day ago', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100 border-indigo-200' },
            ].map((item) => (
              <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 glass-panel z-10">
                   <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${item.bg} ${item.color}`}>
                      {item.title}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{item.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 font-medium mt-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-panel border border-slate-200/60 rounded-3xl p-6 sm:p-8 flex flex-col h-full bg-gradient-to-b from-white to-slate-50">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            Quick Actions
          </h2>
          <div className="space-y-3 flex-1">
            {[
              { label: 'Register New Bus', icon: Bus, href: '/dashboard/buses/new' },
              { label: 'Create Route Map', icon: Map, href: '/dashboard/routes/new' },
              { label: 'Add Bus Stop', icon: MapPin, href: '/dashboard/stops/new' },
            ].map((action, i) => (
              <button key={i} className="group w-full flex items-center p-4 bg-white border border-slate-200 rounded-2xl hover:border-brand-300 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-brand-50 flex items-center justify-center transition-colors">
                  <action.icon className="w-5 h-5 text-slate-600 group-hover:text-brand-600 transition-colors" />
                </div>
                <span className="ml-4 font-bold text-slate-700 group-hover:text-brand-700 transition-colors">{action.label}</span>
                <Plus className="w-5 h-5 ml-auto text-slate-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-600" />
              </button>
            ))}
          </div>

          <div className="mt-8 p-5 bg-gradient-to-br from-brand-600 to-teal-800 rounded-2xl text-white relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white opacity-10 blur-xl group-hover:scale-150 transition-transform duration-500"></div>
            <h3 className="font-bold text-lg mb-1 relative z-10">Need Help?</h3>
            <p className="text-brand-100 text-sm mb-4 relative z-10">Check our admin documentation for guidelines.</p>
            <button className="bg-white/20 hover:bg-white/30 transition-colors px-4 py-2 rounded-xl text-sm font-bold relative z-10 backdrop-blur-md">
              View Docs
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
