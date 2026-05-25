<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/productStore' // Import our global product store
import ProductDetails from '../components/ProductDetails.vue'
import ProductCard from '../components/ProductCard.vue'

// Instantiate the route helper to extract query/params
const route = useRoute()

// Instantiate the product store to pull detailed item and list states
const productStore = useProductStore()

// Dynamic computed selector to resolve the product details from the store using the route param ID
const product = computed(() => {
  return productStore.getProductById(route.params.id)
})

// Dynamic computed list of products excluding the active one as suggestions
const relatedProducts = computed(() => {
  if (!product.value) return []
  return productStore.products.filter(p => p.id !== product.value.id)
})

// Lifecycle check: If store products array is empty (e.g. on direct page reload), fetch them automatically
onMounted(async () => {
  if (productStore.products.length === 0) {
    console.log(`Product store empty on direct navigation to ID: ${route.params.id}. Fetching...`)
    await productStore.fetchProducts()
  } else {
    console.log(`Product details resolved for ID: ${route.params.id}`)
  }
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 pb-12">
    <!-- Show Loading Spinner if fetching is active -->
    <div v-if="productStore.loading" class="flex flex-col items-center justify-center py-20">
      <span class="loading loading-infinity loading-lg text-primary"></span>
      <p class="mt-4 text-base-content/60 font-semibold animate-pulse">Resolving product details...</p>
    </div>

    <!-- Product Details Content -->
    <div v-else-if="product" class="transition-all duration-300">
      <!-- Renders full product information card (handles cart operations internally) -->
      <ProductDetails :product="product" />
      
      <!-- Related items block -->
      <div v-if="relatedProducts.length > 0" class="mt-12">
        <h3 class="text-2xl font-black mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
          Related Products
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <ProductCard 
            v-for="item in relatedProducts" 
            :key="item.id" 
            :product="item" 
          />
        </div>
      </div>
    </div>

    <!-- Error/Not Found State template fallback -->
    <div v-else class="text-center py-16 card bg-base-100 shadow-xl rounded-3xl border border-base-200 p-8 max-w-md mx-auto">
      <div class="w-16 h-16 bg-error/15 text-error rounded-full flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-8 h-8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
      </div>
      <h3 class="text-xl font-extrabold text-base-content mb-2">Product Not Found</h3>
      <p class="text-sm text-base-content/60 leading-relaxed mb-6">
        The item you are searching for does not exist in our system or might have been retired.
      </p>
      <RouterLink to="/" class="btn btn-primary btn-sm rounded-xl px-6">Back to Home</RouterLink>
    </div>
  </div>
</template>
