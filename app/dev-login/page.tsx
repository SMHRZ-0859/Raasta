'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DevLoginPage() {
  const [email, setEmail] = useState('admin@raasta.com')
  const [password, setPassword] = useState('admin123')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  const handleQuickSetup = async () => {
    setLoading(true)
    setMessage('')

    try {
      // 1. Try to sign in first
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) {
        // 2. If user doesn't exist, create it
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name: 'Admin User',
            },
          },
        })

        if (signUpError) throw signUpError

        if (signUpData.user) {
          // 3. Create user profile with admin role
          const { error: profileError } = await supabase
            .from('users')
            .insert({
              id: signUpData.user.id,
              email: signUpData.user.email!,
              name: 'Admin User',
              role: 'admin',
            })

          if (profileError) throw profileError

          // 4. Now sign in
          const { data: finalSignIn, error: finalError } = await supabase.auth.signInWithPassword({
            email,
            password,
          })

          if (finalError) throw finalError

          setMessage('✅ Admin account created and logged in!')
          setTimeout(() => router.push('/dashboard'), 1500)
        }
      } else {
        // User exists, check if admin
        const { data: profile } = await supabase
          .from('users')
          .select('role')
          .eq('id', signInData.user.id)
          .single()

        if (profile?.role === 'admin') {
          setMessage('✅ Logged in as admin!')
          setTimeout(() => router.push('/dashboard'), 1500)
        } else {
          setMessage('❌ User exists but is not an admin')
        }
      }
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quick Admin Setup</h1>
          <p className="text-gray-600">One-click admin account setup for development</p>
        </div>

        <div className="space-y-6">
          {message && (
            <div className={`p-4 rounded-md text-sm ${
              message.includes('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
            }`}>
              {message}
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-md">
            <p className="text-sm text-gray-600 mb-2">Default admin credentials:</p>
            <div className="font-mono text-sm">
              <p>Email: admin@raasta.com</p>
              <p>Password: admin123</p>
            </div>
          </div>

          <button
            onClick={handleQuickSetup}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {loading ? 'Setting up...' : '🚀 Quick Setup & Login'}
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Or go to{' '}
              <a href="/login" className="text-blue-600 hover:text-blue-500">
                regular login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
