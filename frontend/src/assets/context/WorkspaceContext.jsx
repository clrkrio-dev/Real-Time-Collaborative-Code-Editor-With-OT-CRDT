import { useCallback, useEffect, useMemo, useState } from 'react'
import { WorkspaceContext } from './workspaceContext.js'
import { apiRequest } from '../services/api.js'

export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setWorkspace(await apiRequest('/workspace'))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    apiRequest('/workspace')
      .then((data) => {
        if (active) setWorkspace(data)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const sendMessage = useCallback(async (text) => {
    const message = await apiRequest('/messages', {
      method: 'POST',
      body: JSON.stringify({ who: 'you', text }),
    })
    setWorkspace((current) => ({ ...current, messages: [...current.messages, message] }))
  }, [])

  const sendInvite = useCallback(async (email, role) => {
    const invite = await apiRequest('/invites', {
      method: 'POST',
      body: JSON.stringify({ email, role }),
    })
    setWorkspace((current) => ({ ...current, invites: [...current.invites, invite] }))
  }, [])

  const value = useMemo(
    () => ({ workspace, loading, error, refresh, sendMessage, sendInvite }),
    [workspace, loading, error, refresh, sendMessage, sendInvite]
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}
