<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h3 mb-4">
            Nuestros Servicios
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Soluciones profesionales adaptadas a tus necesidades
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="6" v-for="service in services" :key="service.id">
        <v-card elevation="2" class="h-100">
          <v-card-title class="text-h5 mb-3">
            <v-icon :color="service.color" size="32" class="mr-3">{{ service.icon }}</v-icon>
            {{ service.name }}
          </v-card-title>
          <v-card-text>
            <p class="text-body-1 mb-4">{{ service.description }}</p>
            
            <h4 class="mb-2">Características:</h4>
            <v-list density="compact">
              <v-list-item v-for="feature in service.features" :key="feature">
                <template v-slot:prepend>
                  <v-icon color="success" size="20">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>{{ feature }}</v-list-item-title>
              </v-list-item>
            </v-list>

            <div class="mt-4">
              <span class="text-h5 primary--text">Desde ${{ service.price }}/mes</span>
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn :color="service.color" variant="elevated" block>
              <v-icon class="mr-2">mdi-information</v-icon>
              Más Información
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h4 mb-4">Proceso de Contratación</v-card-title>
          <v-stepper alt-labels>
            <v-stepper-header>
              <v-stepper-item title="Consulta" value="1">
                <template v-slot:icon>
                  <v-icon>mdi-clipboard-text</v-icon>
                </template>
              </v-stepper-item>
              <v-divider></v-divider>
              <v-stepper-item title="Evaluación" value="2">
                <template v-slot:icon>
                  <v-icon>mdi-magnify</v-icon>
                </template>
              </v-stepper-item>
              <v-divider></v-divider>
              <v-stepper-item title="Propuesta" value="3">
                <template v-slot:icon>
                  <v-icon>mdi-file-document</v-icon>
                </template>
              </v-stepper-item>
              <v-divider></v-divider>
              <v-stepper-item title="Implementación" value="4">
                <template v-slot:icon>
                  <v-icon>mdi-cog</v-icon>
                </template>
              </v-stepper-item>
            </v-stepper-header>
          </v-stepper>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6 text-center">
          <v-card-title class="text-h4 mb-4">¿Necesitas Ayuda?</v-card-title>
          <v-card-text class="text-body-1 mb-6">
            Nuestro equipo de expertos está listo para ayudarte a encontrar la solución perfecta
          </v-card-text>
          <v-btn size="large" color="primary" to="/contacto" class="mr-4">
            <v-icon class="mr-2">mdi-phone</v-icon>
            Contactar Asesor
          </v-btn>
          <v-btn size="large" color="accent" to="/agendar-cita">
            <v-icon class="mr-2">mdi-calendar-plus</v-icon>
            Agendar Consulta
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Mock service data
const services = ref([
  {
    id: 1,
    name: 'Consultoría Empresarial',
    description: 'Asesoramiento estratégico para optimizar tus procesos de negocio y alcanzar tus objetivos.',
    icon: 'mdi-briefcase',
    color: 'primary',
    price: 499,
    features: [
      'Análisis de procesos',
      'Optimización de recursos',
      'Planificación estratégica',
      'Seguimiento continuo',
      'Reportes detallados'
    ]
  },
  {
    id: 2,
    name: 'Desarrollo a Medida',
    description: 'Soluciones de software personalizadas según las necesidades específicas de tu empresa.',
    icon: 'mdi-code-tags',
    color: 'success',
    price: 899,
    features: [
      'Desarrollo web y móvil',
      'Integración de sistemas',
      'Mantenimiento y soporte',
      'Capacitación del personal',
      'Documentación completa'
    ]
  },
  {
    id: 3,
    name: 'Marketing Digital',
    description: 'Estrategias de marketing digital para aumentar tu visibilidad y generar más clientes.',
    icon: 'mdi-bullhorn',
    color: 'warning',
    price: 399,
    features: [
      'SEO y SEM',
      'Gestión de redes sociales',
      'Email marketing',
      'Análisis de métricas',
      'Contenido creativo'
    ]
  },
  {
    id: 4,
    name: 'Soporte Técnico',
    description: 'Asistencia técnica especializada para mantener tus sistemas funcionando perfectamente.',
    icon: 'mdi-headset',
    color: 'accent',
    price: 199,
    features: [
      'Soporte 24/7',
      'Diagnóstico remoto',
      'Mantenimiento preventivo',
      'Resolución de incidencias',
      'Actualización de sistemas'
    ]
  }
])
</script>
