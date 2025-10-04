'use client'

import { useAuth } from '@/app/contexts/auth-context'
import { supabase } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'

export function AuthStatus() {
  const { user, loading } = useAuth()
  const [sessionInfo, setSessionInfo] = useState<any>(null)

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession()
      setSessionInfo({ session: !!session, error: error?.message })
    }
    checkSession()
  }, [])

  return (
    <div className="fixed top-4 right-4 bg-white border rounded p-2 shadow-lg text-xs max-w-sm">
      <div><strong>Auth Debug:</strong></div>
      <div>Loading: {loading.toString()}</div>
      <div>User: {user ? 'Yes' : 'No'}</div>
      <div>User ID: {user?.id || 'None'}</div>
      <div>Email: {user?.email || 'None'}</div>
      <div>Session: {sessionInfo ? sessionInfo.session.toString() : 'Checking...'}</div>
      {sessionInfo?.error && <div>Error: {sessionInfo.error}</div>}
    </div>
  )
}