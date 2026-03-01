<template>
  <v-app>
    <TheHeader />
    <v-main>
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
    <TheFooter />
  </v-app>
</template>

<script setup lang="ts">
// Default layout with header and footer
</script>
