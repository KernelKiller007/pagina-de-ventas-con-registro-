<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h3 mb-4">
            Acerca de Nosotros
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Conoce nuestra historia, misión y el equipo que hace posible todo
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card elevation="2" class="pa-6 h-100">
          <v-card-title class="text-h4 mb-4">Nuestra Historia</v-card-title>
          <v-card-text class="text-body-1">
            <p class="mb-4">
              Fundada en 2010, MiEmpresa nació de la visión de crear soluciones innovadoras 
              que transformen la manera en que las empresas operan. Comenzamos como un pequeño 
              equipo de desarrolladores apasionados y hemos crecido hasta convertirnos en una 
              empresa líder en el sector.
            </p>
            <p class="mb-4">
              A lo largo de estos años, hemos ayudado a más de 1,000 clientes a alcanzar sus 
              objetivos mediante nuestras soluciones personalizadas y nuestro compromiso inquebrantable 
              con la excelencia.
            </p>
            <p>
              Hoy, continuamos innovando y adaptándonos a las nuevas tecnologías para ofrecer 
              siempre lo mejor a nuestros clientes.
            </p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="2" class="pa-6 h-100">
          <v-card-title class="text-h4 mb-4">Nuestra Misión</v-card-title>
          <v-card-text class="text-body-1">
            <p class="mb-4">
              <strong>Misión:</strong> Proporcionar soluciones tecnológicas innovadoras que 
              impulsen el crecimiento y éxito de nuestros clientes, superando siempre sus expectativas.
            </p>
            <p class="mb-4">
              <strong>Visión:</strong> Ser la empresa líder en soluciones tecnológicas a nivel 
              nacional, reconocida por nuestra calidad, innovación y compromiso con el cliente.
            </p>
            <p>
              <strong>Valores:</strong> Integridad, Innovación, Excelencia, Compromiso, 
              Trabajo en Equipo y Satisfacción del Cliente.
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h4 mb-6 text-center">Nuestro Equipo</v-card-title>
          <v-row>
            <v-col cols="12" md="3" v-for="member in team" :key="member.id">
              <v-card elevation="1" class="text-center pa-4">
                <v-avatar size="120" class="mb-3">
                  <v-img :src="member.avatar" :alt="member.name"></v-img>
                </v-avatar>
                <v-card-title class="text-h6">{{ member.name }}</v-card-title>
                <v-card-text>
                  <p class="text-primary font-weight-bold">{{ member.position }}</p>
                  <p class="text-body-2">{{ member.description }}</p>
                </v-card-text>
                <v-card-actions class="justify-center">
                  <v-btn icon variant="text" color="primary">
                    <v-icon>mdi-linkedin</v-icon>
                  </v-btn>
                  <v-btn icon variant="text" color="info">
                    <v-icon>mdi-twitter</v-icon>
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h4 mb-6 text-center">Logros y Reconocimientos</v-card-title>
          <v-row>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="64" color="primary" class="mb-3">mdi-trophy</v-icon>
              <h3 class="text-h5 mb-2">Mejor Empresa 2023</h3>
              <p>Reconocida por la Cámara de Comercio</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="64" color="success" class="mb-3">mdi-certificate</v-icon>
              <h3 class="text-h5 mb-2">ISO 9001</h3>
              <p>Certificación de Calidad</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="64" color="warning" class="mb-3">mdi-star</v-icon>
              <h3 class="text-h5 mb-2">1000+ Clientes</h3>
              <p>Satisfechos con nuestros servicios</p>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <v-icon size="64" color="accent" class="mb-3">mdi-earth</v-icon>
              <h3 class="text-h5 mb-2">Presencia Nacional</h3>
              <p>Cubriendo todo el país</p>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6 text-center">
          <v-card-title class="text-h4 mb-4">Únete a Nuestro Equipo</v-card-title>
          <v-card-text class="text-body-1 mb-6">
            ¿Estás interesado en formar parte de nuestra familia? Buscamos talentos apasionados 
            que quieran crecer con nosotros.
          </v-card-text>
          <v-btn size="large" color="primary" to="/contacto">
            <v-icon class="mr-2">mdi-briefcase</v-icon>
            Ver Oportunidades
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Mock team data
const team = ref([
  {
    id: 1,
    name: 'Juan Pérez',
    position: 'CEO & Fundador',
    description: 'Con más de 15 años de experiencia en tecnología y negocios.',
    avatar: 'https://picsum.photos/seed/juan/120/120.jpg'
  },
  {
    id: 2,
    name: 'María García',
    position: 'Directora de Operaciones',
    description: 'Experta en optimización de procesos y gestión de equipos.',
    avatar: 'https://picsum.photos/seed/maria/120/120.jpg'
  },
  {
    id: 3,
    name: 'Carlos Rodríguez',
    position: 'CTO',
    description: 'Líder técnico con especialización en arquitectura de software.',
    avatar: 'https://picsum.photos/seed/carlos/120/120.jpg'
  },
  {
    id: 4,
    name: 'Ana Martínez',
    position: 'Directora de Marketing',
    description: 'Estratega digital con experiencia en branding y crecimiento.',
    avatar: 'https://picsum.photos/seed/ana/120/120.jpg'
  }
])
</script>
