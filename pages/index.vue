<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-8 text-center">
          <v-card-title class="text-h3 mb-4">
            Bienvenido a MiEmpresa
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Tu solución integral para productos y servicios de calidad
          </v-card-text>
          <v-btn size="large" color="primary" to="/producto" class="mr-4">
            <v-icon class="mr-2">mdi-shopping</v-icon>
            Ver Productos
          </v-btn>
          <v-btn size="large" color="accent" to="/agendar-cita">
            <v-icon class="mr-2">mdi-calendar-plus</v-icon>
            Agendar Cita
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-6 text-center h-100">
          <v-icon size="64" color="primary" class="mb-4">mdi-package-variant</v-icon>
          <v-card-title class="text-h5 mb-2">Productos Premium</v-card-title>
          <v-card-text>
            Ofrecemos una amplia gama de productos de alta calidad diseñados para satisfacer tus necesidades.
          </v-card-text>
          <v-btn color="primary" variant="outlined" to="/producto">
            Explorar Productos
          </v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-6 text-center h-100">
          <v-icon size="64" color="success" class="mb-4">mdi-wrench</v-icon>
          <v-card-title class="text-h5 mb-2">Servicios Profesionales</v-card-title>
          <v-card-text>
            Contamos con un equipo de expertos listos para brindarte los mejores servicios del mercado.
          </v-card-text>
          <v-btn color="success" variant="outlined" to="/servicio">
            Ver Servicios
          </v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-6 text-center h-100">
          <v-icon size="64" color="accent" class="mb-4">mdi-calendar-check</v-icon>
          <v-card-title class="text-h5 mb-2">Citas Online</v-card-title>
          <v-card-text>
            Agenda tus citas de forma rápida y sencilla desde nuestra plataforma online.
          </v-card-text>
          <v-btn color="accent" variant="outlined" to="/agendar-cita">
            Agendar Ahora
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h4 mb-4 text-center">¿Por qué elegirnos?</v-card-title>
          <v-row>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="48" color="primary" class="mb-2">mdi-star</v-icon>
              <h3>Calidad Garantizada</h3>
              <p>Productos y servicios de la más alta calidad</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="48" color="success" class="mb-2">mdi-clock-fast</v-icon>
              <h3>Atención Rápida</h3>
              <p>Respuesta inmediata a tus necesidades</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="48" color="warning" class="mb-2">mdi-account-group</v-icon>
              <h3>Equipo Experto</h3>
              <p>Profesionales altamente calificados</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="48" color="accent" class="mb-2">mdi-heart</v-icon>
              <h3>Servicio Personalizado</h3>
              <p>Soluciones adaptadas a tus necesidades</p>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
// Redirigir al login al iniciar la aplicación
definePageMeta({
  middleware: 'auth-redirect' as const
})

// Redirección automática al logininicio
onMounted(() => {
  if (typeof window !== 'undefined') {
    const isAuthenticated = localStorage.getItem('auth_token')
    if (!isAuthenticated) {
      navigateTo('/logininicio')
    } else {
      navigateTo('/panel')
    }
  }
})
</script>
