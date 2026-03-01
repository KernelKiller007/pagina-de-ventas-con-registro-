<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h3 mb-4">
            Agendar Cita
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Selecciona una fecha y hora para tu consulta
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h5 mb-4">Detalles de la Cita</v-card-title>
          <v-form @submit.prevent="handleAppointment" ref="appointmentForm">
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
              required
            ></v-text-field>

            <v-select
              v-model="form.type"
              :items="appointmentTypes"
              label="Tipo de Cita"
              :rules="typeRules"
              prepend-inner-icon="mdi-calendar-text"
              variant="outlined"
              required
            ></v-select>

            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.date"
                  label="Fecha"
                  type="date"
                  :rules="dateRules"
                  prepend-inner-icon="mdi-calendar"
                  variant="outlined"
                  :min="minDate"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="form.time"
                  :items="availableTimes"
                  label="Hora"
                  :rules="timeRules"
                  prepend-inner-icon="mdi-clock"
                  variant="outlined"
                  required
                ></v-select>
              </v-col>
            </v-row>

            <v-textarea
              v-model="form.notes"
              label="Notas Adicionales"
              prepend-inner-icon="mdi-message-text"
              variant="outlined"
              rows="3"
              placeholder="Describe el motivo de tu cita..."
            ></v-textarea>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              :loading="loading"
              class="mr-4"
            >
              <v-icon class="mr-2">mdi-calendar-check</v-icon>
              Agendar Cita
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
          <v-card-title class="text-h5 mb-4">Información Importante</v-card-title>
          <v-list density="compact">
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-clock</v-icon>
              </template>
              <v-list-item-title>Duración: 30-60 minutos</v-list-item-title>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="success">mdi-map-marker</v-icon>
              </template>
              <v-list-item-title>Presencial o Virtual</v-list-item-title>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="warning">mdi-bell</v-icon>
              </template>
              <v-list-item-title>Recordatorio 24h antes</v-list-item-title>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="accent">mdi-cancel</v-icon>
              </template>
              <v-list-item-title>Cancelación 2h antes</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>

        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h5 mb-4">Horario de Atención</v-card-title>
          <div class="text-body-1">
            <p class="mb-2"><strong>Lunes - Viernes:</strong></p>
            <p class="mb-4">9:00 AM - 6:00 PM</p>
            <p class="mb-2"><strong>Sábado:</strong></p>
            <p class="mb-4">10:00 AM - 2:00 PM</p>
            <p class="mb-2"><strong>Domingo:</strong></p>
            <p>Cerrado</p>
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
import { ref, computed } from 'vue'

const appointmentForm = ref()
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
  type: '',
  date: '',
  time: '',
  notes: ''
})

// Appointment types
const appointmentTypes = [
  'Consulta General',
  'Soporte Técnico',
  'Ventas',
  'Demostración',
  'Seguimiento',
  'Otro'
]

// Available times
const availableTimes = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM'
]

// Minimum date (today)
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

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
  (v: string) => !!v || 'El teléfono es requerido',
  (v: string) => /^\d{10}$/.test(v) || 'El teléfono debe tener 10 dígitos'
]

const typeRules = [
  (v: string) => !!v || 'El tipo de cita es requerido'
]

const dateRules = [
  (v: string) => !!v || 'La fecha es requerida'
]

const timeRules = [
  (v: string) => !!v || 'La hora es requerida'
]

// Handle appointment booking
const handleAppointment = async () => {
  const { valid } = await appointmentForm.value.validate()
  
  if (!valid) {
    return
  }

  loading.value = true
  showError.value = false
  showSuccess.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock appointment booking - in real app, this would be an API call
    successMessage.value = `¡Cita agendada con éxito! Te esperamos el ${form.value.date} a las ${form.value.time}`
    showSuccess.value = true
    
    // Reset form
    resetForm()
    
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al agendar la cita'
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
    type: '',
    date: '',
    time: '',
    notes: ''
  }
  appointmentForm.value.reset()
}
</script>
