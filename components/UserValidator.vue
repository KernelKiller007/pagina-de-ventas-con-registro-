<template>
  <div>
    <!-- Este componente maneja la validación de usuarios registrados -->
  </div>
</template>

<script setup lang="ts">
// Componente de validación de usuarios
export interface User {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  registeredAt: string
}

// Función para validar credenciales
export const validateUser = (email: string, password: string): User | null => {
  if (typeof window === 'undefined') return null
  
  try {
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
    return registeredUsers.find((user: User) => 
      user.email === email && user.password === password
    ) || null
  } catch (error) {
    console.error('Error validating user:', error)
    return null
  }
}

// Función para verificar si el usuario está autenticado
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false
  
  return !!localStorage.getItem('auth_token')
}

// Función para obtener el usuario actual
export const getCurrentUser = (): any => {
  if (typeof window === 'undefined') return null
  
  try {
    return JSON.parse(localStorage.getItem('current_user') || 'null')
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

// Función para cerrar sesión
export const logout = () => {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem('auth_token')
  localStorage.removeItem('current_user')
}
</script>
