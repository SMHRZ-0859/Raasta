'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signUp } from '@/lib/auth'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await signUp(email, password, name)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Failed to sign up')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f6f2] font-sans">
        <div className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-2xl premium-shadow border border-[#1a1512]/5 text-center transition-all animate-fade-in">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-50 mb-8 ring-8 ring-emerald-50/50">
            <svg className="h-10 w-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-3xl font-black text-[#1a1512] mb-4 uppercase tracking-tight">Identity Created</h2>
          <p className="text-sm font-medium opacity-50 mb-10 leading-relaxed">
            We've sent a verification link to your electronic mail. Please confirm your presence to access the platform.
          </p>
          <Link href="/login" className="btn-primary w-full inline-block">
            Proceed to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex font-sans bg-[#f8f6f2]">
      
      {/* Left Column: Visual Brand Story */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#1a1512] p-12 flex flex-col justify-between">
         <img src="/images/truck-art/bus2.png" alt="Karachi" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay scale-110" />
         <div className="absolute inset-0 bg-gradient-to-tr from-[#3d2b1f] via-transparent to-transparent opacity-80" />
         
         <div className="relative z-10">
            <Link href="/" className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-[#1a1512]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
               </div>
               <div className="flex flex-col text-white">
                  <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-50 leading-tight">Studio</span>
                  <span className="text-xl font-black tracking-tighter uppercase leading-tight">Raasta</span>
               </div>
            </Link>
         </div>

         <div className="relative z-10 max-w-sm">
            <h1 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">Join the movement.</h1>
            <p className="text-sm text-white/50 leading-relaxed italic">
               "Empowering millions of Karachiites with the fusion of high-precision transit data and cultural heritage."
            </p>
         </div>

         <div className="relative z-10 flex gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Crafted with passion in Pakistan</span>
         </div>
      </div>

      {/* Right Column: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 overflow-y-auto">
        <div className="max-w-md w-full animate-fade-in py-12">
          
          <div className="mb-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 mb-4 block lg:hidden uppercase">Studio Raasta</h2>
            <h3 className="text-4xl font-black text-[#1a1512] tracking-tight mb-2 uppercase">Create Identity</h3>
            <p className="text-sm font-medium opacity-50">
              Already a member? {' '}
              <Link href="/login" className="text-[#1a1512] font-black border-b-2 border-orange-500/30 hover:border-orange-500 transition-all">
                Sign in securely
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
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Full Presence</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-white border border-[#1a1512]/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#1a1512]/10 transition-all shadow-sm placeholder:opacity-30 text-sm font-bold"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Electronic Mail</label>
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
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 ml-1">Secure Key</label>
                <input
                  type="password"
                  required
                  placeholder="Min. 8 characters"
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
                     Creating Identity...
                   </>
                 ) : 'Join Platform'}
               </button>
            </div>
            
            <p className="text-[10px] font-black text-center opacity-30 uppercase tracking-widest mt-8 px-8">
               By joining, you agree to our <Link href="#" className="underline">Legal Process</Link> and <Link href="#" className="underline">Identity Privacy</Link>.
            </p>
          </form>

        </div>
      </div>

    </div>
  )
}
