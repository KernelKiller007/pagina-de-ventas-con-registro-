<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h3 mb-4">
            Contacto
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Estamos aquí para ayudarte. Contáctanos por cualquier consulta.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h5 mb-4">Envíanos un Mensaje</v-card-title>
          <v-form @submit.prevent="handleSubmit" ref="contactForm">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.name"
                  label="Nombre Completo"
                  :rules="nameRules"
                  prepend-inner-icon="mdi-account"
                  variant="outlined"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.email"
                  label="Correo Electrónico"
                  type="email"
                  :rules="emailRules"
                  prepend-inner-icon="mdi-email"
                  variant="outlined"
                  required
                ></v-text-field>
              </v-col>
            </v-row>

            <v-text-field
              v-model="form.phone"
              label="Teléfono"
              :rules="phoneRules"
              prepend-inner-icon="mdi-phone"
              variant="outlined"
            ></v-text-field>

            <v-select
              v-model="form.subject"
              :items="subjectOptions"
              label="Asunto"
              :rules="subjectRules"
              prepend-inner-icon="mdi-tag"
              variant="outlined"
              required
            ></v-select>

            <v-textarea
              v-model="form.message"
              label="Mensaje"
              :rules="messageRules"
              prepend-inner-icon="mdi-message-text"
              variant="outlined"
              rows="4"
              required
            ></v-textarea>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              :loading="loading"
              class="mr-4"
            >
              <v-icon class="mr-2">mdi-send</v-icon>
              Enviar Mensaje
            </v-btn>
            <v-btn variant="outlined" @click="resetForm">
              <v-icon class="mr-2">mdi-refresh</v-icon>
              Limpiar
            </v-btn>
          </v-form>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2" class="pa-6 mb-4">
          <v-card-title class="text-h5 mb-4">Información de Contacto</v-card-title>
          <div class="text-body-1">
            <div class="mb-3 d-flex align-center">
              <v-icon color="primary" class="mr-3">mdi-map-marker</v-icon>
              <div>
                <strong>Dirección:</strong><br>
                Calle Principal #123<br>
                Ciudad, País 12345
              </div>
            </div>
            <div class="mb-3 d-flex align-center">
              <v-icon color="primary" class="mr-3">mdi-phone</v-icon>
              <div>
                <strong>Teléfono:</strong><br>
                +1 (555) 123-4567
              </div>
            </div>
            <div class="mb-3 d-flex align-center">
              <v-icon color="primary" class="mr-3">mdi-email</v-icon>
              <div>
                <strong>Correo:</strong><br>
                info@miempresa.com
              </div>
            </div>
            <div class="d-flex align-center">
              <v-icon color="primary" class="mr-3">mdi-clock</v-icon>
              <div>
                <strong>Horario:</strong><br>
                Lun - Vie: 9:00 AM - 6:00 PM<br>
                Sáb: 10:00 AM - 2:00 PM
              </div>
            </div>
          </div>
        </v-card>

        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h5 mb-4">Síguenos</v-card-title>
          <div class="d-flex justify-center">
            <v-btn icon variant="text" color="primary" class="mx-2">
              <v-icon size="32">mdi-facebook</v-icon>
            </v-btn>
            <v-btn icon variant="text" color="info" class="mx-2">
              <v-icon size="32">mdi-twitter</v-icon>
            </v-btn>
            <v-btn icon variant="text" color="error" class="mx-2">
              <v-icon size="32">mdi-instagram</v-icon>
            </v-btn>
            <v-btn icon variant="text" color="blue" class="mx-2">
              <v-icon size="32">mdi-linkedin</v-icon>
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Success Alert -->
    <v-snackbar
      v-model="showSuccess"
      color="success"
      timeout="3000"
      location="top"
    >
      {{ successMessage }}
    </v-snackbar>

    <!-- Error Alert -->
    <v-snackbar
      v-model="showError"
      color="error"
      timeout="3000"
      location="top"
    >
      {{ errorMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const contactForm = ref()
const loading = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Form data
const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

// Subject options
const subjectOptions = [
  'Consulta General',
  'Soporte Técnico',
  'Ventas',
  'Facturación',
  'Sugerencias',
  'Otros'
]

// Validation rules
const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => v.length >= 2 || 'El nombre debe tener al menos 2 caracteres'
]

const emailRules = [
  (v: string) => !!v || 'El correo electrónico es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido'
]

const phoneRules = [
  (v: string) => !v || /^\d{10}$/.test(v) || 'El teléfono debe tener 10 dígitos'
]

const subjectRules = [
  (v: string) => !!v || 'El asunto es requerido'
]

const messageRules = [
  (v: string) => !!v || 'El mensaje es requerido',
  (v: string) => v.length >= 10 || 'El mensaje debe tener al menos 10 caracteres'
]

// Handle form submission
const handleSubmit = async () => {
  const { valid } = await contactForm.value.validate()
  
  if (!valid) {
    return
  }

  loading.value = true
  showError.value = false
  showSuccess.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock submission - in real app, this would be an API call
    successMessage.value = '¡Mensaje enviado con éxito! Te responderemos pronto.'
    showSuccess.value = true
    
    // Reset form
    resetForm()
    
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al enviar el mensaje'
    showError.value = true
  } finally {
    loading.value = false
  }
}

// Reset form
const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  }
  contactForm.value.reset()
}
</script>
