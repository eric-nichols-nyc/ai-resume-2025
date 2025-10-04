'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/utils/supabase/client'

export function AuthDebug() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testConnection = async () => {
    setLoading(true)
    try {
      console.log('Testing Supabase connection...')
      console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
      console.log('Supabase Key length:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length)
      
      const { data, error } = await supabase.from('users').select('*').limit(1)
      setResult({ 
        type: 'connection_test',
        success: !error,
        data: data || null,
        error: error?.message || null 
      })
    } catch (err: any) {
      setResult({ 
        type: 'connection_test',
        success: false,
        error: err.message 
      })
    }
    setLoading(false)
  }

  const testLogin = async () => {
    if (!email || !password) {
      setResult({ error: 'Please enter email and password' })
      return
    }

    setLoading(true)
    try {
      console.log('Testing login with:', email)
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      console.log('Login result:', { data, error })
      
      setResult({
        type: 'login_test',
        success: !error,
        data: data?.user ? {
          id: data.user.id,
          email: data.user.email,
          email_confirmed_at: data.user.email_confirmed_at,
          user_metadata: data.user.user_metadata
        } : null,
        session: data?.session ? 'Session created' : 'No session',
        error: error?.message || null
      })
    } catch (err: any) {
      console.error('Login error:', err)
      setResult({ 
        type: 'login_test',
        success: false,
        error: err.message 
      })
    }
    setLoading(false)
  }

  const testSignup = async () => {
    if (!email || !password) {
      setResult({ error: 'Please enter email and password' })
      return
    }

    setLoading(true)
    try {
      console.log('Testing signup with:', email)
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: 'Test User'
          }
        }
      })

      console.log('Signup result:', { data, error })
      
      setResult({
        type: 'signup_test',
        success: !error,
        data: data?.user ? {
          id: data.user.id,
          email: data.user.email,
          email_confirmed_at: data.user.email_confirmed_at
        } : null,
        session: data?.session ? 'Session created' : 'No session',
        error: error?.message || null
      })
    } catch (err: any) {
      console.error('Signup error:', err)
      setResult({ 
        type: 'signup_test',
        success: false,
        error: err.message 
      })
    }
    setLoading(false)
  }

  const checkSession = async () => {
    setLoading(true)
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      setResult({
        type: 'session_check',
        session: session ? {
          access_token: session.access_token ? 'Present' : 'Missing',
          expires_at: session.expires_at,
          user_id: session.user?.id
        } : 'No session',
        user: user ? {
          id: user.id,
          email: user.email,
          email_confirmed_at: user.email_confirmed_at
        } : 'No user',
        errors: {
          session_error: error?.message,
          user_error: userError?.message
        }
      })
    } catch (err: any) {
      setResult({ 
        type: 'session_check',
        error: err.message 
      })
    }
    setLoading(false)
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Auth Debug Tool</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="debug-email">Email</Label>
            <Input
              id="debug-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
            />
          </div>
          <div>
            <Label htmlFor="debug-password">Password</Label>
            <Input
              id="debug-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button 
            onClick={testConnection} 
            disabled={loading}
            variant="outline"
          >
            Test Connection
          </Button>
          <Button 
            onClick={testLogin} 
            disabled={loading}
          >
            Test Login
          </Button>
          <Button 
            onClick={testSignup} 
            disabled={loading}
            variant="secondary"
          >
            Test Signup
          </Button>
          <Button 
            onClick={checkSession} 
            disabled={loading}
            variant="outline"
          >
            Check Session
          </Button>
        </div>

        {loading && <p>Loading...</p>}

        {result && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <h3 className="font-bold mb-2">Debug Result:</h3>
            <pre className="text-sm overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-bold mb-2">Environment Check:</h3>
          <div className="text-sm space-y-1">
            <p><strong>Supabase URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL || 'Missing'}</p>
            <p><strong>Anon Key:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Present' : 'Missing'}</p>
            <p><strong>Key Length:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}