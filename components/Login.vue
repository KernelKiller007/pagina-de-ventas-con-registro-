<template>
  <v-container class="fill-height">
    <v-row justify="center" align="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="8" class="pa-6">
          <v-card-title class="text-center text-h4 mb-6">
            Registrarse
          </v-card-title>

          <v-form @submit.prevent="handleRegister" ref="registerForm">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="registerData.firstName"
                  label="Nombre"
                  :rules="nameRules"
                  prepend-inner-icon="mdi-account"
                  variant="outlined"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="registerData.lastName"
                  label="Apellido"
                  :rules="nameRules"
                  prepend-inner-icon="mdi-account"
                  variant="outlined"
                  required
                ></v-text-field>
              </v-col>
            </v-row>

            <v-text-field
              v-model="registerData.email"
              label="Correo Electrónico"
              type="email"
              :rules="emailRules"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              class="mb-4"
              required
            ></v-text-field>

            <v-text-field
              v-model="registerData.phone"
              label="Teléfono"
              :rules="phoneRules"
              prepend-inner-icon="mdi-phone"
              variant="outlined"
              class="mb-4"
            ></v-text-field>

            <v-text-field
              v-model="registerData.password"
              label="Contraseña"
              :type="showPassword ? 'text' : 'password'"
              :rules="passwordRules"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showPassword = !showPassword"
              variant="outlined"
              class="mb-4"
              required
            ></v-text-field>

            <v-text-field
              v-model="registerData.confirmPassword"
              label="Confirmar Contraseña"
              :type="showConfirmPassword ? 'text' : 'password'"
              :rules="confirmPasswordRules"
              prepend-inner-icon="mdi-lock-check"
              :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showConfirmPassword = !showConfirmPassword"
              variant="outlined"
              class="mb-4"
              required
            ></v-text-field>

            <v-checkbox
              v-model="registerData.acceptTerms"
              :rules="termsRules"
              label="Acepto los términos y condiciones"
              class="mb-4"
              required
            ></v-checkbox>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="loading"
              class="mb-4"
            >
              Registrarse
            </v-btn>

            <v-divider class="my-4"></v-divider>

            <div class="text-center">
              <p class="mb-2">¿Ya tienes una cuenta?</p>
              <v-btn
                @click="$emit('showLogin')"
                variant="text"
                color="primary"
              >
                Inicia sesión aquí
              </v-btn>
            </div>
          </v-form>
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

// Emit events
const emit = defineEmits(['showLogin', 'registered'])

const registerForm = ref()
const loading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Register data
const registerData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

// Validation rules
const nameRules = [
  (v: string) => !!v || 'Este campo es requerido',
  (v: string) => v.length >= 2 || 'Debe tener al menos 2 caracteres'
]

const emailRules = [
  (v: string) => !!v || 'El correo electrónico es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido'
]

const phoneRules = [
  (v: string) => !v || /^\d{10}$/.test(v) || 'El teléfono debe tener 10 dígitos'
]

const passwordRules = [
  (v: string) => !!v || 'La contraseña es requerida',
  (v: string) => v.length >= 6 || 'La contraseña debe tener al menos 6 caracteres'
]

const confirmPasswordRules = [
  (v: string) => !!v || 'Confirma tu contraseña',
  (v: string) => v === registerData.value.password || 'Las contraseñas no coinciden'
]

const termsRules = [
  (v: boolean) => !!v || 'Debes aceptar los términos y condiciones'
]

// Handle registration
const handleRegister = async () => {
  const { valid } = await registerForm.value.validate()
  
  if (!valid) {
    return
  }

  loading.value = true
  showError.value = false
  showSuccess.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Store user data in localStorage for validation
    const userData = {
      firstName: registerData.value.firstName,
      lastName: registerData.value.lastName,
      email: registerData.value.email,
      phone: registerData.value.phone,
      password: registerData.value.password,
      registeredAt: new Date().toISOString()
    }
    
    if (typeof window !== 'undefined') {
      // Get existing users or create new array
      const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
      existingUsers.push(userData)
      localStorage.setItem('registered_users', JSON.stringify(existingUsers))
    }
    
    successMessage.value = '¡Registro exitoso! Ahora puedes iniciar sesión.'
    showSuccess.value = true
    
    // Emit registered event with user data
    emit('registered', userData)
    
    // Clear form
    registerData.value = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    }
    
    // Show login form after successful registration
    setTimeout(() => {
      emit('showLogin')
    }, 2000)
    
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al registrarse'
    showError.value = true
  } finally {
    loading.value = false
  }
}
</script>
