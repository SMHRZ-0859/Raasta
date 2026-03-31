'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function DebugPage() {
  const [status, setStatus] = useState('Checking...')
  const [error, setError] = useState('')

  useEffect(() => {
    checkSupabaseConnection()
  }, [])

  const checkSupabaseConnection = async () => {
    try {
      // Check if Supabase is configured
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      
      setStatus('Supabase configured: ' + !!supabaseUrl)
      
      // Test database connection
      const { data, error } = await supabase.from('users').select('count')
      
      if (error) {
        setError('Database error: ' + error.message)
      } else {
        setStatus('✅ Supabase connected successfully!')
      }
    } catch (err: any) {
      setError('Connection error: ' + err.message)
    }
  }

  const testCreateUser = async () => {
    try {
      setStatus('Creating test user...')
      
      const { data, error } = await supabase.auth.signUp({
        email: 'test@example.com',
        password: 'test123',
        options: {
          data: { name: 'Test User' }
        }
      })
      
      if (error) {
        setError('Signup error: ' + error.message)
      } else {
        setStatus('✅ Test user created: ' + data.user?.email)
      }
    } catch (err: any) {
      setError('Create user error: ' + err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Debug Page</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded">
            <p className="text-sm font-medium">Status:</p>
            <p className="text-sm">{status}</p>
          </div>
          
          {error && (
            <div className="p-4 bg-red-50 rounded">
              <p className="text-sm font-medium text-red-800">Error:</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <button
            onClick={testCreateUser}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Test Create User
          </button>
          
          <div className="text-center space-y-2">
            <a href="/dev-login" className="text-blue-600 hover:underline block">
              Try Admin Login
            </a>
            <a href="/quick-user" className="text-green-600 hover:underline block">
              Try User Login
            </a>
            <a href="/login" className="text-gray-600 hover:underline block">
              Regular Login
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
