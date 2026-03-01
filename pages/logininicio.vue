<template>
  <div class="login-page">
    <!-- Login Form -->
    <v-container v-if="showLoginForm" class="fill-height">
      <v-row justify="center" align="center">
        <v-col cols="12" md="8" lg="6">
          <v-card elevation="8" class="pa-6">
            <v-card-title class="text-center text-h4 mb-6">
              Iniciar Sesión
            </v-card-title>

            <v-form @submit.prevent="handleLogin" ref="loginForm">
              <v-text-field
                v-model="loginData.email"
                label="Correo Electrónico"
                type="email"
                :rules="emailRules"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                class="mb-4"
                required
              ></v-text-field>

              <v-text-field
                v-model="loginData.password"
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

              <v-checkbox
                v-model="loginData.rememberMe"
                label="Recordarme"
                class="mb-4"
              ></v-checkbox>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                :loading="loading"
                class="mb-4"
              >
                Iniciar Sesión
              </v-btn>

              <v-divider class="my-4"></v-divider>

              <div class="text-center">
                <p class="mb-2">¿No tienes una cuenta?</p>
                <v-btn
                  @click="showLoginForm = false"
                  variant="text"
                  color="primary"
                >
                  Regístrate aquí
                </v-btn>
              </div>
            </v-form>
          </v-card>
        </v-col>
      </v-row>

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

    <!-- Register Form -->
    <Login v-else @show-login="showLoginForm = true" @registered="handleUserRegistered" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loginForm = ref()
const loading = ref(false)
const showLoginForm = ref(true)
const showPassword = ref(false)
const showError = ref(false)
const errorMessage = ref('')

// Login data
const loginData = ref({
  email: '',
  password: '',
  rememberMe: false
})

// Validation rules
const emailRules = [
  (v: string) => !!v || 'El correo electrónico es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido'
]

const passwordRules = [
  (v: string) => !!v || 'La contraseña es requerida',
  (v: string) => v.length >= 6 || 'La contraseña debe tener al menos 6 caracteres'
]

// Handle login
const handleLogin = async () => {
  const { valid } = await loginForm.value.validate()
  
  if (!valid) {
    return
  }

  loading.value = true
  showError.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Validate against registered users
    if (typeof window !== 'undefined') {
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
      const user = registeredUsers.find((u: any) => 
        u.email === loginData.value.email && u.password === loginData.value.password
      )
      
      if (user) {
        // Store authentication token and user data
        const token = 'auth_token_' + Date.now()
        localStorage.setItem('auth_token', token)
        localStorage.setItem('current_user', JSON.stringify({
          email: user.email,
          name: `${user.firstName} ${user.lastName}`,
          firstName: user.firstName,
          lastName: user.lastName
        }))
        
        // Redirect to panel
        router.push('/panel')
      } else {
        throw new Error('Credenciales incorrectas')
      }
    }
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al iniciar sesión'
    showError.value = true
  } finally {
    loading.value = false
  }
}

// Handle user registration
const handleUserRegistered = (userData: any) => {
  // Auto-login after registration
  loginData.value.email = userData.email
  showLoginForm.value = true
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
