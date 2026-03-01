interface User {
  email: string
  name: string
}

export const useAuth = () => {
  const isAuthenticated = ref(false)
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const userName = computed(() => user.value?.name || 'Usuario')
  const userEmail = computed(() => user.value?.email || 'usuario@example.com')

  const login = (email: string, password: string) => {
    // Mock authentication - in real app, this would be an API call
    if (email === 'admin@example.com' && password === 'password') {
      const newToken = 'mock_token_' + Date.now()
      const userData: User = {
        email: email,
        name: 'Usuario Demo'
      }
      
      token.value = newToken
      user.value = userData
      isAuthenticated.value = true
      
      // Store in localStorage for persistence
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', newToken)
        localStorage.setItem('user_data', JSON.stringify(userData))
      }
      
      return true
    }
    return false
  }

  const logout = () => {
    token.value = null
    user.value = null
    isAuthenticated.value = false
    
    // Remove from localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
    }
  }

  const checkAuth = () => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('auth_token')
      const userData = localStorage.getItem('user_data')
      
      if (storedToken && userData) {
        try {
          const parsedUser = JSON.parse(userData)
          token.value = storedToken
          user.value = parsedUser
          isAuthenticated.value = true
          return true
        } catch (error) {
          console.error('Error parsing user data:', error)
          logout()
        }
      }
    }
    return false
  }

  // Check authentication on initialization
  onMounted(() => {
    checkAuth()
  })

  return {
    isAuthenticated: readonly(isAuthenticated),
    user: readonly(user),
    token: readonly(token),
    userName,
    userEmail,
    login,
    logout,
    checkAuth
  }
}
