<template>
  <v-app-bar color="primary" dark elevation="4">
    <v-container class="d-flex align-center">
      <!-- Logo de empresa -->
      <v-btn to="/" variant="text" class="mr-4">
        <v-icon size="large" class="mr-2">mdi-domain</v-icon>
        <span class="text-h6 font-weight-bold">MiEmpresa</span>
      </v-btn>

      <v-spacer></v-spacer>

      <!-- Navigation menu for desktop -->
      <div class="d-none d-md-flex">
        <v-btn to="/producto" variant="text">Producto</v-btn>
        <v-btn to="/servicio" variant="text">Servicio</v-btn>
        <v-btn to="/contacto" variant="text">Contacto</v-btn>
        <v-btn to="/acerca" variant="text">Acerca</v-btn>
        <v-btn to="/agendar-cita" variant="text" color="accent">Agendar Cita</v-btn>
      </div>

      <v-spacer></v-spacer>

      <!-- Authentication buttons -->
      <div class="d-none d-md-flex">
        <v-btn v-if="!isLoggedIn" to="/login" variant="outlined" class="mr-2">
          Iniciar Sesión
        </v-btn>
        <v-btn v-if="!isLoggedIn" to="/register" variant="elevated" color="accent">
          Registrarse
        </v-btn>
        <v-btn v-if="isLoggedIn" to="/panel" variant="elevated" color="accent">
          <v-icon class="mr-2">mdi-account-circle</v-icon>
          Panel
        </v-btn>
        <v-btn v-if="isLoggedIn" @click="logout" variant="outlined" class="ml-2">
          Cerrar Sesión
        </v-btn>
      </div>

      <!-- Mobile menu button -->
      <v-btn icon @click="drawer = !drawer">
        <v-icon>mdi-menu</v-icon>
      </v-btn>
    </v-container>
  </v-app-bar>

  <!-- Mobile navigation drawer -->
  <v-navigation-drawer v-model="drawer" temporary location="right">
    <v-list>
      <v-list-item to="/producto">
        <v-list-item-title>Producto</v-list-item-title>
      </v-list-item>
      <v-list-item to="/servicio">
        <v-list-item-title>Servicio</v-list-item-title>
      </v-list-item>
      <v-list-item to="/contacto">
        <v-list-item-title>Contacto</v-list-item-title>
      </v-list-item>
      <v-list-item to="/acerca">
        <v-list-item-title>Acerca</v-list-item-title>
      </v-list-item>
      <v-list-item to="/agendar-cita">
        <v-list-item-title>Agendar Cita</v-list-item-title>
      </v-list-item>
      
      <v-divider></v-divider>
      
      <v-list-item v-if="!isLoggedIn" to="/login">
        <v-list-item-title>Iniciar Sesión</v-list-item-title>
      </v-list-item>
      <v-list-item v-if="!isLoggedIn" to="/register">
        <v-list-item-title>Registrarse</v-list-item-title>
      </v-list-item>
      <v-list-item v-if="isLoggedIn" to="/panel">
        <v-list-item-title>Panel de Control</v-list-item-title>
      </v-list-item>
      <v-list-item v-if="isLoggedIn" @click="logout">
        <v-list-item-title>Cerrar Sesión</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const drawer = ref(false)
const isLoggedIn = ref(false)

// Check authentication status on mount
onMounted(() => {
  checkAuthStatus()
})

// Check if user is logged in
const checkAuthStatus = () => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token')
    isLoggedIn.value = !!token
  }
}

// Logout function
const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_data')
  }
  isLoggedIn.value = false
  router.push('/login')
}

// Watch for route changes to update auth status
watch(() => route.path, () => {
  checkAuthStatus()
})
</script>
