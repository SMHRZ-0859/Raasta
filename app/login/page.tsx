'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn } from '@/lib/auth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await signIn(email, password)
      router.push('/map')
    } catch (err: any) {
      setError(err.message || 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex font-sans bg-[#f8f6f2]">
      
      {/* Left Column: Visual Brand Story */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#1a1512] p-12 flex-col justify-between">
         <img src="/images/truck-art/bus1.png" alt="Karachi" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity" />
         <div className="absolute inset-0 bg-gradient-to-br from-[#3d2b1f]/80 to-transparent" />
         
         <div className="relative z-10">
            <Link href="/" className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-[#1a1512]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
               </div>
               <div className="flex flex-col text-white">
                  <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-50">Studio</span>
                  <span className="text-xl font-black tracking-tighter uppercase">Raasta</span>
               </div>
            </Link>
         </div>

         <div className="relative z-10 max-w-sm">
            <h1 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">The journey starts here.</h1>
            <p className="text-sm text-white/50 leading-relaxed italic">
               "Navigate Karachi with the precision of modern data and the soul of timeless art."
            </p>
         </div>

         <div className="relative z-10 flex gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">© 2026 Studio Raasta</span>
         </div>
      </div>

      {/* Right Column: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="max-w-md w-full animate-fade-in">
          
          <div className="mb-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 mb-4 block lg:hidden uppercase">Studio Raasta</h2>
            <h3 className="text-4xl font-black text-[#1a1512] tracking-tight mb-2 uppercase">Welcome Back</h3>
            <p className="text-sm font-medium opacity-50">
              New to the platform? {' '}
              <Link href="/signup" className="text-[#1a1512] font-black border-b-2 border-orange-500/30 hover:border-orange-500 transition-all">
                Create Account
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Email Connection</label>
                <input
                  type="email"
                  required
                  placeholder="commuter@raasta.com"
                  className="w-full px-6 py-4 bg-white border border-[#1a1512]/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#1a1512]/10 transition-all shadow-sm placeholder:opacity-30 text-sm font-bold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Secret Key</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-white border border-[#1a1512]/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#1a1512]/10 transition-all shadow-sm placeholder:opacity-30 text-sm font-bold"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-4">
               <button
                 type="submit"
                 disabled={loading}
                 className="btn-primary w-full flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
               >
                 {loading ? (
                   <>
                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                     Authorizing...
                   </>
                 ) : 'Enter Platform'}
               </button>
            </div>
            
            <div className="flex justify-center mt-12">
               <Link href="/forgot-password" title="Recover Access" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 hover:opacity-100 transition-all">Lost Access?</Link>
            </div>
          </form>

        </div>
      </div>

    </div>
  )
}
