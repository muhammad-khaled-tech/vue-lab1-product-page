<script setup>
import { onMounted } from 'vue'
import { useCartStore } from '../stores/cartStore' // Import our global cart store

// Instantiate the cart store to reactive query the totals badge
const cartStore = useCartStore()

onMounted(() => {
  console.log("NavBar mounted with active cart integration")
})
</script>

<template>
  <!-- Navigation Header utilizing backdrop blur for professional sleek aesthetics -->
  <nav class="navbar bg-base-100/90 backdrop-blur-md shadow-lg rounded-2xl mb-8 max-w-5xl mx-auto px-4 sticky top-4 z-50">
    <div class="flex-1">
      <RouterLink to="/" class="btn btn-ghost text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        👟 COZY KICKS
      </RouterLink>
    </div>
    <div class="flex-none">
      <ul class="menu menu-horizontal gap-1.5 font-semibold">
        <!-- Navigation Link: Home -->
        <li>
          <RouterLink to="/" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all">
            Home
          </RouterLink>
        </li>
        <!-- Navigation Link: Cart (includes the dynamic shopping cart badge) -->
        <li>
          <RouterLink to="/cart" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all flex items-center gap-1.5">
            🛒 Cart
            <!-- Displays real-time quantity badge. Animates subtly when items are added -->
            <span v-if="cartStore.totalItems > 0" class="badge badge-sm badge-secondary font-black scale-105 transition-all">
              {{ cartStore.totalItems }}
            </span>
          </RouterLink>
        </li>
        <!-- Navigation Link: About -->
        <li>
          <RouterLink to="/about" exact-active-class="bg-primary text-primary-content" class="rounded-xl px-4 py-2 transition-all">
            About
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
