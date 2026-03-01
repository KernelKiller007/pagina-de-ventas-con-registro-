<template>
  <v-footer color="primary" dark class="px-4">
    <v-container>
      <v-row>
        <!-- Company Info -->
        <v-col cols="12" md="4">
          <div class="d-flex align-center mb-4">
            <v-icon size="large" class="mr-2">mdi-domain</v-icon>
            <span class="text-h6 font-weight-bold">MiEmpresa</span>
          </div>
          <p class="text-body-2">
            Somos una empresa comprometida con ofrecer los mejores productos y servicios 
            a nuestros clientes, con calidad y excelencia en cada detalle.
          </p>
          <div class="mt-4">
            <v-btn icon variant="text" class="mr-2">
              <v-icon>mdi-facebook</v-icon>
            </v-btn>
            <v-btn icon variant="text" class="mr-2">
              <v-icon>mdi-twitter</v-icon>
            </v-btn>
            <v-btn icon variant="text" class="mr-2">
              <v-icon>mdi-instagram</v-icon>
            </v-btn>
            <v-btn icon variant="text">
              <v-icon>mdi-linkedin</v-icon>
            </v-btn>
          </div>
        </v-col>

        <!-- Quick Links -->
        <v-col cols="12" md="4">
          <h3 class="text-h6 mb-4">Enlaces Rápidos</h3>
          <v-list density="compact" bg-color="transparent">
            <v-list-item to="/producto" class="px-0">
              <v-list-item-title>Producto</v-list-item-title>
            </v-list-item>
            <v-list-item to="/servicio" class="px-0">
              <v-list-item-title>Servicio</v-list-item-title>
            </v-list-item>
            <v-list-item to="/contacto" class="px-0">
              <v-list-item-title>Contacto</v-list-item-title>
            </v-list-item>
            <v-list-item to="/acerca" class="px-0">
              <v-list-item-title>Acerca de Nosotros</v-list-item-title>
            </v-list-item>
            <v-list-item to="/agendar-cita" class="px-0">
              <v-list-item-title>Agendar Cita</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-col>

        <!-- Contact Info -->
        <v-col cols="12" md="4">
          <h3 class="text-h6 mb-4">Información de Contacto</h3>
          <div class="text-body-2">
            <div class="mb-2 d-flex align-center">
              <v-icon class="mr-2">mdi-map-marker</v-icon>
              Calle Principal #123, Ciudad, País
            </div>
            <div class="mb-2 d-flex align-center">
              <v-icon class="mr-2">mdi-phone</v-icon>
              +1 (555) 123-4567
            </div>
            <div class="mb-2 d-flex align-center">
              <v-icon class="mr-2">mdi-email</v-icon>
              info@miempresa.com
            </div>
            <div class="d-flex align-center">
              <v-icon class="mr-2">mdi-clock</v-icon>
              Lun - Vie: 9:00 AM - 6:00 PM
            </div>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <!-- Copyright -->
      <div class="text-center">
        <p class="text-body-2 mb-0">
          © {{ new Date().getFullYear() }} MiEmpresa. Todos los derechos reservados.
        </p>
      </div>
    </v-container>
  </v-footer>
</template>

<script setup lang="ts">
// No additional script needed for static footer
</script>
