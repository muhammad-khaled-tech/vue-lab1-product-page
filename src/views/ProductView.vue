<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import ProductDetails from '../components/ProductDetails.vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps({
  products: { type: Array, required: true }
})

const emit = defineEmits(['buy'])
const route = useRoute()

const product = computed(() => {
  return props.products.find(p => p.id === parseInt(route.params.id))
})

const relatedProducts = computed(() => {
  return props.products.filter(p => p.id !== product.value?.id)
})

onMounted(() => {
  console.log(`ProductView mounted for ID: ${route.params.id}`)
})

onUnmounted(() => {
  console.log("ProductView unmounted")
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 pb-12">
    <div v-if="product">
      <ProductDetails :product="product" @buy="id => emit('buy', id)" />
      
      <div class="mt-12">
        <h3 class="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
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
    <div v-else class="text-center py-12">
      <div class="alert alert-error max-w-md mx-auto rounded-2xl shadow-lg">
        <span>Product not found. Please try another item.</span>
      </div>
      <RouterLink to="/" class="btn btn-primary mt-6 rounded-xl">Back to Home</RouterLink>
    </div>
  </div>
</template>
