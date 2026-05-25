<script setup>
import { onMounted, onUnmounted } from 'vue'
import CarouselBanner from '../components/CarouselBanner.vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps({
  products: { type: Array, required: true }
})

onMounted(() => {
  console.log(`HomeView mounted — ${props.products.length} products loaded`)
})

onUnmounted(() => {
  console.log("HomeView unmounted")
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 pb-12">
    <CarouselBanner />
    <h2 class="text-3xl font-black tracking-tight mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
      Featured Products
    </h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard 
        v-for="product in products" 
        :key="product.id" 
        :product="product" 
      />
    </div>
  </div>
</template>
