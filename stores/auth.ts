import { defineStore } from 'pinia'

interface User {
  email: string
  name: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    user: null as User | null,
    token: null as string | null
  }),

  getters: {
    userName: (state) => state.user?.name || 'Usuario',
    userEmail: (state) => state.user?.email || 'usuario@example.com'
  },

  actions: {
    login(email: string, password: string) {
      // Mock authentication - in real app, this would be an API call
      if (email === 'admin@example.com' && password === 'password') {
        const token = 'mock_token_' + Date.now()
        const user: User = {
          email: email,
          name: 'Usuario Demo'
        }
        
        this.token = token
        this.user = user
        this.isAuthenticated = true
        
        // Store in localStorage for persistence
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('user_data', JSON.stringify(user))
        }
        
        return true
      }
      return false
    },

    logout() {
      this.token = null
      this.user = null
      this.isAuthenticated = false
      
      // Remove from localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_data')
      }
    },

    checkAuth() {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('auth_token')
        const userData = localStorage.getItem('user_data')
        
        if (token && userData) {
          try {
            const user = JSON.parse(userData)
            this.token = token
            this.user = user
            this.isAuthenticated = true
            return true
          } catch (error) {
            console.error('Error parsing user data:', error)
            this.logout()
          }
        }
      }
      return false
    }
  }
})
