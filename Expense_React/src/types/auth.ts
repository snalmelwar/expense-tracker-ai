// ── What we send to FastAPI ────────────────────────

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface LoginRequest {
  email: string
  password: string
}
// ── What we GET BACK from FastAPI ────────────────────────

export interface AuthResponse {
  name: string
  email: string
  access_token: string
  token_type: string   // usually "bearer"
}

export interface User {
  id: number
  name: string
  email: string
  created_at?: string
}

// ── App State Types ──────────────────────────────────────

// What AuthContext will store
export interface AuthContextType {
  user: string | null
  token: string | null
  login: (data: AuthResponse) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}