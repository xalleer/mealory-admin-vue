export interface LoginBody {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  accessToken: string
  expiresIn: number
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}