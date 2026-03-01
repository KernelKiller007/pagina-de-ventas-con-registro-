<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="4" class="pa-6">
          <v-card-title class="text-h3 mb-4">
            Nuestros Productos
          </v-card-title>
          <v-card-text class="text-h6 mb-6">
            Descubre nuestra selección de productos de alta calidad
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="4" v-for="product in products" :key="product.id">
        <v-card elevation="2" class="h-100">
          <v-img
            :src="product.image"
            height="200"
            cover
            class="align-end"
          >
            <v-card-title class="text-white bg-black bg-opacity-50">
              {{ product.name }}
            </v-card-title>
          </v-img>
          <v-card-text>
            <p class="text-body-1 mb-2">{{ product.description }}</p>
            <div class="d-flex justify-space-between align-center">
              <span class="text-h5 primary--text">${{ product.price }}</span>
              <v-chip :color="product.stock > 0 ? 'success' : 'error'">
                {{ product.stock > 0 ? 'En Stock' : 'Agotado' }}
              </v-chip>
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn color="primary" variant="elevated" block :disabled="product.stock === 0">
              <v-icon class="mr-2">mdi-cart-plus</v-icon>
              {{ product.stock > 0 ? 'Agregar al Carrito' : 'No Disponible' }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12">
        <v-card elevation="2" class="pa-6">
          <v-card-title class="text-h4 mb-4">Características Principales</v-card-title>
          <v-row>
            <v-col cols="12" md="4">
              <div class="d-flex align-center mb-4">
                <v-icon size="32" color="primary" class="mr-3">mdi-shield-check</v-icon>
                <div>
                  <h3>Garantía de Calidad</h3>
                  <p>Todos nuestros productos cuentan con garantía</p>
                </div>
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="d-flex align-center mb-4">
                <v-icon size="32" color="success" class="mr-3">mdi-truck-fast</v-icon>
                <div>
                  <h3>Envío Rápido</h3>
                  <p>Entrega en 24-48 horas hábiles</p>
                </div>
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="d-flex align-center mb-4">
                <v-icon size="32" color="accent" class="mr-3">mdi-cash-refund</v-icon>
                <div>
                  <h3>Devoluciones Fáciles</h3>
                  <p>30 días de política de devolución</p>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Mock product data
const products = ref([
  {
    id: 1,
    name: 'Producto Premium',
    description: 'Producto de alta calidad con características avanzadas y diseño elegante.',
    price: 299.99,
    stock: 15,
    image: 'https://picsum.photos/seed/product1/400/200.jpg'
  },
  {
    id: 2,
    name: 'Producto Estándar',
    description: 'Solución confiable y económica para necesidades diarias.',
    price: 149.99,
    stock: 8,
    image: 'https://picsum.photos/seed/product2/400/200.jpg'
  },
  {
    id: 3,
    name: 'Producto Básico',
    description: 'Opción ideal para principiantes con funcionalidades esenciales.',
    price: 79.99,
    stock: 0,
    image: 'https://picsum.photos/seed/product3/400/200.jpg'
  },
  {
    id: 4,
    name: 'Producto Profesional',
    description: 'Herramienta profesional para usuarios avanzados y expertos.',
    price: 599.99,
    stock: 5,
    image: 'https://picsum.photos/seed/product4/400/200.jpg'
  },
  {
    id: 5,
    name: 'Producto Compacto',
    description: 'Diseño portátil sin sacrificar funcionalidad.',
    price: 199.99,
    stock: 12,
    image: 'https://picsum.photos/seed/product5/400/200.jpg'
  },
  {
    id: 6,
    name: 'Producto Deluxe',
    description: 'Edición especial con características exclusivas.',
    price: 899.99,
    stock: 3,
    image: 'https://picsum.photos/seed/product6/400/200.jpg'
  }
])
</script>
