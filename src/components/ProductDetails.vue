<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '../stores/cartStore' // Import our global cart store

const props = defineProps({
  product: { type: Object, required: true }
})

// Instantiate the cart store to trigger addToCart directly
const cartStore = useCartStore()

onMounted(() => console.log("ProductDetails mounted with Cart integration"))
onUnmounted(() => console.log("ProductDetails unmounted"))

const discountedPrice = computed(() => {
  return props.product.price - (props.product.price * props.product.discount) / 100
})
</script>

<template>
  <div class="card lg:card-side bg-base-100 shadow-2xl rounded-3xl overflow-hidden border border-base-200">
    <figure class="lg:w-1/2 relative bg-base-200">
      <img :src="product.image" :alt="product.name" class="w-full h-80 lg:h-full object-cover" />
      <span v-if="product.badge" class="badge badge-lg badge-error font-bold absolute top-4 left-4 shadow-lg">{{ product.badge }}</span>
    </figure>
    <div class="card-body lg:w-1/2 p-8 justify-between">
      <div>
        <div class="flex flex-wrap gap-1 mb-2">
          <span v-for="tag in product.tags" :key="tag" class="badge badge-sm badge-outline">{{ tag }}</span>
        </div>
        <h2 class="card-title text-3xl font-black mb-2">{{ product.name }}</h2>
        <p class="text-base-content/70 leading-relaxed mb-6">{{ product.description }}</p>
        
        <div class="flex items-baseline gap-3 mb-4">
          <span class="text-3xl font-black text-success">${{ discountedPrice.toFixed(2) }}</span>
          <span v-if="product.discount > 0" class="text-lg line-through text-base-content/40">${{ product.price.toFixed(2) }}</span>
          <span v-if="product.discount > 0" class="badge badge-error">Save {{ product.discount }}%</span>
        </div>
        
        <div class="flex items-center gap-2 mb-6">
          <span class="text-sm font-semibold">Stock:</span>
          <span :class="['font-bold text-sm', product.stock > 0 ? 'text-success' : 'text-error']">
            {{ product.stock > 0 ? `${product.stock} items left` : 'Out of Stock' }}
          </span>
        </div>
      </div>
      
      <div class="card-actions">
        <button 
          @click="cartStore.addToCart(product)" 
          :disabled="product.stock <= 0"
          class="btn btn-primary w-full rounded-xl text-lg font-bold transition-all hover:scale-102 active:scale-98"
        >
          {{ product.stock > 0 ? 'Buy Now' : 'Out of Stock' }}
        </button>
      </div>
    </div>
  </div>
</template>

