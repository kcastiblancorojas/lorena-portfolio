import { createContext, useContext, useState } from 'react'
import * as api from '../api.js'

// Shared login state: any component can call useAuth() to know who is signed in
const AuthContext = createContext(null)

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem('session')) || null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  // session = { token, user: { _id, name, email, role } } or null
  const [session, setSession] = useState(loadSession)

  async function signin(email, password) {
    const data = await api.signin({ email, password })
    const newSession = { token: data.token, user: data.user }
    localStorage.setItem('session', JSON.stringify(newSession))
    setSession(newSession)
    return newSession.user
  }

  async function signout() {
    try {
      await api.signout()
    } catch {
      // even if the server call fails, still sign out on this browser
    }
    localStorage.removeItem('session')
    setSession(null)
  }

  const value = {
    user: session?.user || null,
    token: session?.token || null,
    isAdmin: session?.user?.role === 'admin',
    signin,
    signout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}