export default defineNuxtRouteMiddleware((to, from) => {
  // Verificar si el usuario está autenticado
  const isAuthenticated = import.meta.client ? 
    localStorage.getItem('auth_token') : null

  // Si no está autenticado y no está en la página de login, redirigir al login
  if (!isAuthenticated && to.path !== '/logininicio') {
    return navigateTo('/logininicio')
  }
})
