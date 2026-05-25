<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <!-- Main shell layout container with full screen height and a subtle background -->
  <div class="min-h-screen bg-base-200 pb-12 transition-all duration-300">
    <!-- Header Navigation Bar -->
    <NavBar />

    <!-- Main dynamic viewport managed by Vue Router -->
    <RouterView />
  </div>
</template>
