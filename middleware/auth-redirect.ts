export default defineNuxtRouteMiddleware((to, from) => {
  // Verificar si el usuario está autenticado
  const isAuthenticated = import.meta.client ? 
    localStorage.getItem('auth_token') : null

  // Si está autenticado, redirigir al panel
  if (isAuthenticated) {
    return navigateTo('/panel')
  }
})
