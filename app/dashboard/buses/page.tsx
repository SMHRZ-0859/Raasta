'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Bus } from '@/types'
import { Plus, Search, Filter, Edit3, Trash2, Bus as BusIcon, X } from 'lucide-react'

export default function BusesManagement() {
  const [buses, setBuses] = useState<Bus[]>([])
  const [routes, setRoutes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingBus, setEditingBus] = useState<Bus | null>(null)
  const [formData, setFormData] = useState({
    registration_number: '',
    route_id: '',
    status: 'active' as 'active' | 'inactive' | 'maintenance',
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [busesData, routesData] = await Promise.all([
        supabase.from('buses').select('*, routes(name)'),
        supabase.from('routes').select('*'),
      ])

      if (busesData.data) setBuses(busesData.data)
      if (routesData.data) setRoutes(routesData.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      if (editingBus) {
        await supabase
          .from('buses')
          .update(formData)
          .eq('id', editingBus.id)
      } else {
        await supabase
          .from('buses')
          .insert(formData)
      }
      
      setShowModal(false)
      setEditingBus(null)
      setFormData({ registration_number: '', route_id: '', status: 'active' })
      fetchData()
    } catch (error) {
      console.error('Error saving bus:', error)
    }
  }

  const handleEdit = (bus: Bus) => {
    setEditingBus(bus)
    setFormData({
      registration_number: bus.registration_number || '',
      route_id: bus.route_id || '',
      status: bus.status || 'active',
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this bus?')) {
      try {
        await supabase.from('buses').delete().eq('id', id)
        fetchData()
      } catch (error) {
        console.error('Error deleting bus:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="py-12 animate-pulse space-y-8">
        <div className="h-12 bg-white/50 rounded-2xl w-1/3" />
        <div className="h-96 bg-white/50 rounded-[2.5rem]" />
      </div>
    )
  }

  return (
    <div className="py-8 space-y-10">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 mb-2">Fleet Operations</h2>
          <h1 className="text-4xl font-black text-[#1a1512] tracking-tight uppercase">Bus Management</h1>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-3 !py-3.5"
        >
          <Plus className="w-4 h-4" />
          Add New Vehicle
        </button>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-[#1a1512]/5 overflow-hidden">
        
        {/* Table Controls */}
        <div className="p-8 border-b border-[#1a1512]/5">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 group w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1512]/20 group-focus-within:text-[#1a1512] transition-colors" />
              <input
                type="text"
                placeholder="DISCOVER BY REGISTRATION..."
                className="w-full pl-12 pr-6 py-4 bg-[#f8f6f2] border-none rounded-2xl text-[10px] font-black tracking-widest focus:ring-1 focus:ring-[#1a1512]/10 transition-all placeholder:text-[#1a1512]/20 uppercase"
              />
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
               <div className="relative flex-1 md:flex-none">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#1a1512]/30" />
                  <select className="pl-10 pr-8 py-4 bg-[#f8f6f2] border-none rounded-2xl text-[10px] font-black tracking-widest focus:ring-1 focus:ring-[#1a1512]/10 transition-all appearance-none uppercase w-full">
                    <option value="">Status: All</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
               </div>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#f8f6f2]/50 border-b border-[#1a1512]/5">
                {['Vehicle', 'Route Assignment', 'Operational Status', 'Last Activity', 'Actions'].map(h => (
                  <th key={h} className="px-8 py-6 text-left text-[10px] font-black text-[#1a1512]/40 uppercase tracking-[0.2em]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1a1512]/5">
              {buses.map((bus) => (
                <tr key={bus.id} className="group hover:bg-[#f8f6f2]/40 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-[#1a1512]/5 flex items-center justify-center text-[#1a1512]/40 group-hover:bg-[#1a1512] group-hover:text-white transition-all">
                          <BusIcon className="w-5 h-5" />
                       </div>
                       <span className="text-xs font-black tracking-tight uppercase">
                         {bus.registration_number || `BUS-${bus.id.slice(0, 8)}`}
                       </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold text-[#1a1512]/60 italic font-serif">
                      {bus.routes?.name || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 inline-flex text-[9px] font-black uppercase tracking-widest rounded-full ${
                      bus.status === 'active' ? 'bg-emerald-50 text-emerald-700' :
                      bus.status === 'inactive' ? 'bg-rose-50 text-rose-700' :
                      'bg-orange-50 text-orange-700'
                    }`}>
                      {bus.status || 'Active'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-bold text-[#1a1512]/40 uppercase tracking-widest">
                      {new Date(bus.last_updated || bus.created_at || new Date().toISOString()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleEdit(bus)}
                        className="p-2 text-[#1a1512]/30 hover:text-emerald-600 transition-colors bg-[#f8f6f2] rounded-lg border border-[#1a1512]/5 hover:border-emerald-200"
                        title="Edit Vehicle"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(bus.id)}
                        className="p-2 text-[#1a1512]/30 hover:text-rose-600 transition-colors bg-[#f8f6f2] rounded-lg border border-[#1a1512]/5 hover:border-rose-200"
                        title="Remove Vehicle"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modern Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-[#1a1512]/40 backdrop-blur-md" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl premium-shadow overflow-hidden animate-slide-up">
             <div className="p-10">
                <div className="flex justify-between items-center mb-10">
                   <div>
                      <h3 className="text-[10px] font-black opacity-30 uppercase tracking-[0.4em] mb-2">{editingBus ? 'Modify Vehicle' : 'New Assignment'}</h3>
                      <h4 className="text-3xl font-black text-[#1a1512] tracking-tight uppercase">{editingBus ? 'Edit Bus' : 'Add Bus'}</h4>
                   </div>
                   <button onClick={() => setShowModal(false)} className="p-3 bg-[#f8f6f2] rounded-2xl hover:bg-rose-50 hover:text-rose-600 transition-all">
                      <X className="w-5 h-5" />
                   </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="space-y-5">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Registration Identifier</label>
                        <input
                          type="text"
                          required
                          placeholder="E.G. K-1234"
                          className="w-full px-6 py-4 bg-[#f8f6f2] border-none rounded-2xl text-xs font-bold focus:ring-1 focus:ring-[#1a1512]/10 transition-all uppercase"
                          value={formData.registration_number}
                          onChange={(e) => setFormData({ ...formData, registration_number: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Assigned Route</label>
                        <select
                          required
                          className="w-full px-6 py-4 bg-[#f8f6f2] border-none rounded-2xl text-xs font-bold focus:ring-1 focus:ring-[#1a1512]/10 transition-all appearance-none uppercase"
                          value={formData.route_id}
                          onChange={(e) => setFormData({ ...formData, route_id: e.target.value })}
                        >
                          <option value="">Select Target Route</option>
                          {routes.map((route) => (
                            <option key={route.id} value={route.id}>
                              {route.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Operational State</label>
                        <div className="grid grid-cols-3 gap-3">
                           {['active', 'inactive', 'maintenance'].map(s => (
                             <button
                                key={s}
                                type="button"
                                onClick={() => setFormData({ ...formData, status: s as any })}
                                className={`py-3 px-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${
                                  formData.status === s 
                                  ? 'bg-[#1a1512] text-white border-[#1a1512] shadow-lg' 
                                  : 'bg-[#f8f6f2] text-[#1a1512]/40 border-transparent hover:border-[#1a1512]/10'
                                }`}
                             >
                               {s}
                             </button>
                           ))}
                        </div>
                      </div>
                   </div>

                   <div className="pt-8 flex gap-4">
                     <button
                       type="button"
                       onClick={() => setShowModal(false)}
                       className="flex-1 py-4 bg-[#f8f6f2] text-[#1a1512]/40 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-rose-50 transition-all"
                     >
                       Discard
                     </button>
                     <button
                       type="submit"
                       className="flex-1 btn-primary !py-4"
                     >
                       {editingBus ? 'Update Asset' : 'Confirm Vehicle'}
                     </button>
                   </div>
                </form>
             </div>
          </div>
        </div>
      )}
    </div>
  )
}
