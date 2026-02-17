import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'
import type { AuthState, User, LoginBody } from '@/types/auth.model'
import authApi from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const authState = computed<AuthState>(() => ({
    user: user.value,
    token: token.value,
    isAuthenticated: isAuthenticated.value,
    isLoading: isLoading.value,
    error: error.value
  }))

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setError = (errorMessage: string | null) => {
    error.value = errorMessage
  }

  const setUser = (userData: User) => {
    user.value = userData
  }

  const setToken = (authToken: string) => {
    token.value = authToken
    localStorage.setItem('auth_token', authToken)
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    error.value = null
    localStorage.removeItem('auth_token')
  }

  const login = async (credentials: LoginBody): Promise<void> => {
    try {
      setLoading(true)
      setError(null)

      if (credentials.email && credentials.password) {
        const response = await authApi.login(credentials)
        setUser(response.user)
        setToken(response.accessToken)
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = async (): Promise<void> => {
    try {
      setLoading(true)
        
      await authApi.logout()
        
      clearAuth()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Logout failed')
    } finally {
      setLoading(false)
    }
  }



  return {
    user: readonly(user),
    token: readonly(token),
    isLoading: readonly(isLoading),
    error: readonly(error),
    
    isAuthenticated,
    authState,
    
    login,
    logout,
    clearAuth
  }
})


