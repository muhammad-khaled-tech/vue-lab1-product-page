<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log("NavBar mounted")
})

onUnmounted(() => {
  console.log("NavBar unmounted")
})
</script>

<template>
  <nav class="navbar bg-base-100/90 backdrop-blur-md shadow-lg rounded-2xl mb-8 max-w-5xl mx-auto px-4 sticky top-4 z-50">
    <div class="flex-1">
      <RouterLink to="/" class="btn btn-ghost text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        👟 COZY KICKS
      </RouterLink>
    </div>
    <div class="flex-none">
      <ul class="menu menu-horizontal gap-1 font-semibold">
        <li>
          <RouterLink to="/" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all">
            Home
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/product/1" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all">
            Sample Product
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/about" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all">
            About
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
