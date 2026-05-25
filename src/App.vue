<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'

const products = ref([
  { id: 1, name: "Cozy Sneakers", description: "High-quality sneakers...",
    image: "https://via.placeholder.com/300", badge: "NEW",
    price: 120, discount: 20, stock: 10, tags: ["Fashion", "Casual", "Sport"] },
  { id: 2, name: "Running Shoes", description: "Built for speed and comfort.",
    image: "https://via.placeholder.com/300", badge: "",
    price: 90, discount: 10, stock: 5, tags: ["Sport", "Running"] },
  { id: 3, name: "Casual Boots", description: "Rugged boots for everyday adventures.",
    image: "https://via.placeholder.com/300", badge: "SALE",
    price: 150, discount: 0, stock: 8, tags: ["Casual", "Winter"] },
  { id: 4, name: "Flip Flops", description: "Light and breezy for sunny days.",
    image: "https://via.placeholder.com/300", badge: "",
    price: 30, discount: 50, stock: 20, tags: ["Summer", "Casual"] }
])

function handleBuy(id) {
  const p = products.value.find(prod => prod.id === id)
  if (p && p.stock > 0) {
    p.stock--
  }
}
</script>

<template>
  <div class="min-h-screen bg-base-200 pb-12 transition-all duration-300">
    <NavBar />
    <RouterView :products="products" @buy="handleBuy" />
  </div>
</template>
