import { useState, useEffect, useContext, createContext } from "react"
import { User, AuthContextType, AuthResponse } from "../types/auth"

// ── Create Context ────────────────────────────────────────
const AuthContext = createContext<AuthContextType | null>(null)

// ── Provider ──────────────────────────────────────────────
export const AuthProvider = ({ children}:{ children: React.ReactNode } ) => {
  const [user, setUser] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  
  // derived — NOT a useState
  const isAuthenticated = token !== null

  // Restore session on page refresh
  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem("user")
    if(savedToken) {
      setToken(savedToken)
    }
    if(savedUser){
      console.log(savedUser)
      setUser(savedUser)
    }
    }, [])

  const login = async (data: AuthResponse) => {
    localStorage.setItem('token', data.access_token) 
    setToken(data.access_token)
    localStorage.setItem('user', data.name)
    setUser(data.name)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    window.location.replace('/login')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
