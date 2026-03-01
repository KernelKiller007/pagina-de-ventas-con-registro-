<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h4 mb-6">
            Panel de Control
          </v-card-title>

          <v-card-text>
            <p class="text-h6 mb-4">¡Bienvenido, {{ userName }}!</p>
            <p class="body-1 mb-6">Este es tu panel de control personalizado.</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <!-- Stats Cards -->
      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-4 text-center">
          <v-icon size="48" color="primary" class="mb-2">mdi-calendar-check</v-icon>
          <v-card-title class="text-h5">Citas Agendadas</v-card-title>
          <v-card-text class="text-h3 primary--text">3</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-4 text-center">
          <v-icon size="48" color="success" class="mb-2">mdi-package-variant</v-icon>
          <v-card-title class="text-h5">Productos Activos</v-card-title>
          <v-card-text class="text-h3 success--text">5</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-4 text-center">
          <v-icon size="48" color="warning" class="mb-2">mdi-cog</v-icon>
          <v-card-title class="text-h5">Servicios</v-card-title>
          <v-card-text class="text-h3 warning--text">2</v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <!-- Quick Actions -->
      <v-col cols="12" md="6">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="text-h6 mb-4">Acciones Rápidas</v-card-title>
          <v-list>
            <v-list-item to="/agendar-cita" prepend-icon="mdi-calendar-plus">
              <v-list-item-title>Agendar Nueva Cita</v-list-item-title>
            </v-list-item>
            <v-list-item to="/producto" prepend-icon="mdi-package">
              <v-list-item-title>Ver Productos</v-list-item-title>
            </v-list-item>
            <v-list-item to="/servicio" prepend-icon="mdi-wrench">
              <v-list-item-title>Ver Servicios</v-list-item-title>
            </v-list-item>
            <v-list-item to="/contacto" prepend-icon="mdi-email">
              <v-list-item-title>Contactar Soporte</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <!-- Recent Activity -->
      <v-col cols="12" md="6">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="text-h6 mb-4">Actividad Reciente</v-card-title>
          <v-timeline density="compact">
            <v-timeline-item dot-color="primary">
              <div>
                <strong>Nueva cita agendada</strong>
                <div class="text-caption">Hace 2 días</div>
              </div>
            </v-timeline-item>
            <v-timeline-item dot-color="success">
              <div>
                <strong>Producto actualizado</strong>
                <div class="text-caption">Hace 5 días</div>
              </div>
            </v-timeline-item>
            <v-timeline-item dot-color="warning">
              <div>
                <strong>Servicio contratado</strong>
                <div class="text-caption">Hace 1 semana</div>
              </div>
            </v-timeline-item>
          </v-timeline>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="text-h6 mb-4">Configuración de Cuenta</v-card-title>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                label="Nombre"
                :model-value="userName"
                prepend-inner-icon="mdi-account"
                variant="outlined"
                readonly
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                label="Correo Electrónico"
                :model-value="userEmail"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                readonly
              ></v-text-field>
            </v-col>
          </v-row>
          <v-btn color="primary" variant="outlined" class="mr-2">
            <v-icon class="mr-2">mdi-pencil</v-icon>
            Editar Perfil
          </v-btn>
          <v-btn color="error" variant="outlined" @click="logout">
            <v-icon class="mr-2">mdi-logout</v-icon>
            Cerrar Sesión
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// Proteger esta página con middleware de autenticación
definePageMeta({
  middleware: 'auth'
})

const router = useRouter()
const userName = ref('')
const userEmail = ref('')

// Load user data
onMounted(() => {
  if (typeof window !== 'undefined') {
    const userData = localStorage.getItem('current_user')
    
    if (userData) {
      try {
        const user = JSON.parse(userData)
        userName.value = user.name || 'Usuario'
        userEmail.value = user.email || 'usuario@example.com'
      } catch (error) {
        console.error('Error parsing user data:', error)
        userName.value = 'Usuario'
        userEmail.value = 'usuario@example.com'
      }
    }
  }
})

// Logout function
const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('current_user')
  }
  router.push('/logininicio')
}
</script>
