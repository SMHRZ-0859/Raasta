'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HeroSection() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#f8f6f2] overflow-hidden font-sans text-[#1a1512]">
      
      {/* Modern Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-[#1a1512]/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#1a1512] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                 <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black tracking-[0.3em] uppercase opacity-50 leading-tight">Studio</span>
                <span className="text-xl font-black tracking-tighter uppercase leading-tight">Raasta</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-12">
              {['Home', 'Live Map', 'About', 'Buses'].map(link => (
                <Link key={link} href={link === 'Live Map' ? '/map' : link === 'Buses' ? '/dashboard/buses' : '#'} className="text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-100 opacity-40 transition-all">{link}</Link>
              ))}
            </div>

            <Link href="/signup" className="btn-primary !px-10 !py-3.5 !text-[10px]">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Grid Container */}
      <div className="pt-32 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Vertical Focus Card */}
          <div className="lg:col-span-3 group relative h-[500px] lg:h-auto">
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl premium-shadow ring-1 ring-black/5">
              <img src="/images/truck-art/bus1.png" alt="Karachi Bus" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Center Column: Main Hero Content */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center px-4 py-12 bg-white rounded-[3rem] shadow-sm border border-[#1a1512]/5 relative">
             <div className="absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#1a1512]/10 to-transparent" />
             
             <span className="text-[10px] font-black tracking-[0.4em] uppercase mb-6 animate-slide-up opacity-60">Journey Beyond The Ordinary</span>
             
             <h1 className="text-7xl md:text-[10rem] font-black text-[#1a1512] leading-[0.85] tracking-tightest mb-10 animate-fade-in uppercase">
               RAASTA
             </h1>
             
             <div className="max-w-md mx-auto mb-10">
               <p className="text-sm font-medium leading-relaxed opacity-60 italic">
                 "Raasta presents a fusion of Karachi's cultural vibrancy and contemporary transit precision. Navigating the city like a masterpiece in motion."
               </p>
             </div>
             
             <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                <Link href="/map" className="btn-primary flex-1">Launch Live Map</Link>
                <Link href="#features" className="btn-secondary flex-1">Explore Features</Link>
             </div>

             <div className="absolute bottom-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#1a1512]/10 to-transparent" />
          </div>

          {/* Right Column: Secondary Support Card */}
          <div className="lg:col-span-3 flex flex-col gap-8">
             <div className="flex-1 rounded-[2.5rem] overflow-hidden shadow-xl premium-shadow group ring-1 ring-black/5">
               <img src="/images/truck-art/bus2.png" alt="Karachi Truck Art" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
             </div>

             {/* Dynamic Sidebar Section (Services / Features) */}
             <div className="bg-white p-8 rounded-[2.5rem] border border-[#1a1512]/5 shadow-sm">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 opacity-40">Features</h4>
                <div className="space-y-6">
                   {[
                     {title: 'Smart Routes', desc: 'AI-powered transit optimization.', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7'},
                     {title: 'Live Tracking', desc: 'Precision GPS for every bus.', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'},
                     {title: 'Fare Engine', desc: 'Predictable pricing for everyone.', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'}
                   ].map(f => (
                     <div key={f.title} className="group cursor-pointer">
                        <div className="flex items-center gap-4 mb-1">
                           <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 group-hover:bg-[#1a1512] group-hover:text-white transition-all">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} /></svg>
                           </div>
                           <h5 className="font-bold text-sm">{f.title}</h5>
                        </div>
                        <p className="text-xs opacity-50 pl-12">{f.desc}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Secondary Grid: About & Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
           
           {/* About Section */}
           <div className="lg:col-span-8 bg-white rounded-[2.5rem] border border-[#1a1512]/5 shadow-sm p-12 flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-1/3 aspect-square rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-black/5">
                 <img src="/images/truck-art/pattern.png" alt="Pattern" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                 <h2 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">About Raasta</h2>
                 <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">Who We Are</h3>
                 <p className="text-sm leading-relaxed opacity-60 mb-8 max-w-xl">
                   "Preserving Karachi's heritage, reimagining urban mobility. We build exceptional experiences inspired by the raw beauty of Pakistani truck art. Charting a new path in multidisciplinary transit design."
                 </p>
                 <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                       {[11,12,13].map(i => <img key={i} className="w-10 h-10 rounded-full border-4 border-white shadow-sm" src={`https://i.pravatar.cc/100?img=${i}`} alt="Avatar" />)}
                    </div>
                    <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Join 50k Commuters</span>
                 </div>
              </div>
           </div>

           {/* Testimonials Section */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              {[
                {name: 'Zeenat K.', role: 'Daily Commuter', text: 'Raasta finally brought the vibrant soul of Karachi to transit tech. Stunning and functional.'},
                {name: 'Imran H.', role: 'Urban Planner', text: 'An incredible blend of heritage and precision. The live maps are a game changer.'}
              ].map((t, idx) => (
                <div key={t.name} className="bg-white rounded-[2rem] border border-[#1a1512]/5 shadow-sm p-8 flex flex-col gap-4">
                   <div className="flex items-center gap-4">
                      <img className="w-10 h-10 rounded-full border-2 border-[#1a1512]/5" src={`https://i.pravatar.cc/100?img=${10 + idx}`} alt={t.name} />
                      <div>
                         <h6 className="font-bold text-sm tracking-tight">{t.name}</h6>
                         <span className="text-[10px] opacity-40 uppercase font-bold tracking-widest">{t.role}</span>
                      </div>
                   </div>
                   <p className="text-sm italic opacity-60 leading-relaxed font-serif">"{t.text}"</p>
                </div>
              ))}
           </div>

        </div>
      </div>

    </div>
  )
}
