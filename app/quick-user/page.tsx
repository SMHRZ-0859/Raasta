'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function QuickUserPage() {
  const [email, setEmail] = useState('user@raasta.com')
  const [password, setPassword] = useState('user123')
  const [name, setName] = useState('Test User')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  const handleQuickUserSetup = async () => {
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
              name,
            },
          },
        })

        if (signUpError) throw signUpError

        if (signUpData.user) {
          // 3. Create user profile with user role (default)
          const { error: profileError } = await supabase
            .from('users')
            .insert({
              id: signUpData.user.id,
              email: signUpData.user.email!,
              name,
              role: 'user', // Regular user role
            })

          if (profileError) throw profileError

          // 4. Now sign in
          const { data: finalSignIn, error: finalError } = await supabase.auth.signInWithPassword({
            email,
            password,
          })

          if (finalError) throw finalError

          setMessage('✅ User account created and logged in!')
          setTimeout(() => router.push('/map'), 1500)
        }
      } else {
        // User exists, check role
        const { data: profile } = await supabase
          .from('users')
          .select('role')
          .eq('id', signInData.user.id)
          .single()

        if (profile?.role === 'user') {
          setMessage('✅ Logged in as user!')
          setTimeout(() => router.push('/map'), 1500)
        } else if (profile?.role === 'admin') {
          setMessage('⚠️ This is an admin account. Redirecting to dashboard...')
          setTimeout(() => router.push('/dashboard'), 1500)
        } else {
          setMessage('❌ User role not found')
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quick User Setup</h1>
          <p className="text-gray-600">Create a regular user account for testing</p>
        </div>

        <div className="space-y-6">
          {message && (
            <div className={`p-4 rounded-md text-sm ${
              message.includes('✅') ? 'bg-green-50 text-green-800' : 
              message.includes('⚠️') ? 'bg-yellow-50 text-yellow-800' :
              'bg-red-50 text-red-800'
            }`}>
              {message}
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-md">
            <p className="text-sm text-gray-600 mb-2">Default user credentials:</p>
            <div className="font-mono text-sm">
              <p>Email: user@raasta.com</p>
              <p>Password: user123</p>
              <p>Name: Test User</p>
            </div>
          </div>

          <button
            onClick={handleQuickUserSetup}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {loading ? 'Setting up...' : '👤 Create User & Login'}
          </button>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Or go to{' '}
              <a href="/signup" className="text-blue-600 hover:text-blue-500">
                regular signup
              </a>
            </p>
            <p className="text-sm text-gray-600">
              Admin?{' '}
              <a href="/dev-login" className="text-blue-600 hover:text-blue-500">
                Quick admin setup
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
