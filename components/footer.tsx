import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#f8f6f2] text-[#1a1512] border-t border-[#1a1512]/5 py-20">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-8">
           
           <div className="max-w-md">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-full bg-[#1a1512] flex items-center justify-center shadow-lg">
                   <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] font-black tracking-[0.3em] uppercase opacity-50 leading-tight">Studio</span>
                  <span className="text-lg font-black tracking-tighter uppercase leading-tight">Raasta</span>
                </div>
              </div>
              <p className="text-sm font-medium opacity-50 leading-relaxed mb-8">
                Karachi's smart bus finder app. We merge heritage with precision to navigate the city's vibrant streets. Redefining urban mobility through cultural art and intelligent data.
              </p>
              <div className="flex gap-4">
                 {['Twitter', 'Instagram', 'LinkedIn'].map(s => (
                   <a key={s} href="#" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-all">{s}</a>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <div>
                 <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-40">Platform</h5>
                 <ul className="space-y-4">
                    {['Live Map', 'Route Planner', 'Buses', 'Sign Up'].map(l => (
                      <li key={l}><Link href={l === 'Live Map' ? '/map' : l === 'Buses' ? '/dashboard/buses' : '#'} className="text-xs font-bold hover:opacity-50 transition-all">{l}</Link></li>
                    ))}
                 </ul>
              </div>
              <div>
                 <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-40">Company</h5>
                 <ul className="space-y-4">
                    {['About Us', 'Contact', 'Journal', 'Process'].map(l => (
                      <li key={l}><Link href="#" className="text-xs font-bold hover:opacity-50 transition-all">{l}</Link></li>
                    ))}
                 </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                 <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-40">Legal</h5>
                 <ul className="space-y-4">
                    {['Privacy', 'Terms', 'Licensing'].map(l => (
                      <li key={l}><Link href="#" className="text-xs font-bold hover:opacity-50 transition-all">{l}</Link></li>
                    ))}
                 </ul>
              </div>
           </div>

        </div>

        <div className="mt-20 pt-12 border-t border-[#1a1512]/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em]">
             © 2026 Studio Raasta. All rights reserved.
           </p>
           <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em]">
             Made in Karachi for the World.
           </p>
        </div>
      </div>
    </footer>
  )
}
