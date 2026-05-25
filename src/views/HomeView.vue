<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '../stores/productStore' // Import our Pinia store for products
import CarouselBanner from '../components/CarouselBanner.vue'
import ProductCard from '../components/ProductCard.vue'

// Instantiate the product store to access products list, loading state, and fetch actions
const productStore = useProductStore()

// Trigger the API request on mount to load fresh product catalog
onMounted(() => {
  productStore.fetchProducts()
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 pb-12">
    <!-- Carousel banner display -->
    <CarouselBanner />
    
    <h2 class="text-3xl font-black tracking-tight mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
      Featured Products
    </h2>

    <!-- Visual state loading indicator -->
    <div v-if="productStore.loading" class="flex flex-col items-center justify-center py-16">
      <span class="loading loading-infinity loading-lg text-primary"></span>
      <p class="mt-4 text-base-content/60 font-semibold animate-pulse">Fetching fresh kicks from server...</p>
    </div>

    <!-- Error Alert fallback with Retry helper -->
    <div v-else-if="productStore.error" class="alert alert-error max-w-md mx-auto rounded-3xl shadow-xl flex items-center gap-3 my-8">
      <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6 text-error-content" fill="none" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div class="flex-grow">
        <h3 class="font-bold text-error-content text-sm">Failed to Load Products</h3>
        <p class="text-xs text-error-content/85">{{ productStore.error }}</p>
      </div>
      <button @click="productStore.fetchProducts" class="btn btn-sm btn-ghost hover:bg-black/10 rounded-xl">Retry</button>
    </div>

    <!-- Empty state message if fetch succeeded but returned no products -->
    <div v-else-if="productStore.products.length === 0" class="text-center py-16 card bg-base-100 rounded-3xl border border-dashed border-base-300">
      <p class="text-base-content/50 font-bold">No products available at the moment.</p>
    </div>

    <!-- Main products grid containing loaded ProductCards -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard 
        v-for="product in productStore.products" 
        :key="product.id" 
        :product="product" 
      />
    </div>
  </div>
</template>
