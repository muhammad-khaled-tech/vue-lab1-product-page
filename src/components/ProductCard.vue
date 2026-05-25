<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore' // Import our global cart store

const props = defineProps({
  product: { type: Object, required: true }
})

const router = useRouter()

// Instantiate the cart store to trigger addToCart directly
const cartStore = useCartStore()

onMounted(() => console.log("ProductCard mounted"))

// Computes appropriate CSS badge style depending on status type
const badgeClass = computed(() => {
  if (props.product.badge === 'SALE') return 'badge-error'
  if (props.product.badge === 'NEW') return 'badge-success'
  return 'badge-primary'
})

// Computes the actual payable price after discount deduction
const discountedPrice = computed(() => {
  return props.product.price - (props.product.price * props.product.discount) / 100
})

// Redirects to Product details page
function goToDetails() {
  router.push(`/product/${props.product.id}`)
}
</script>

<template>
  <!-- Interactive Card with clean animations and shadows -->
  <div class="card bg-base-100 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-base-200">
    <figure class="relative h-48 overflow-hidden bg-base-200">
      <img :src="product.image" :alt="product.name" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
      <span v-if="product.badge" :class="['badge badge-md font-bold absolute top-3 left-3 shadow-md z-10', badgeClass]">
        {{ product.badge }}
      </span>
    </figure>
    <div class="card-body p-5 flex flex-col justify-between flex-grow">
      <div>
        <h2 class="card-title text-lg font-bold line-clamp-1 mb-1">{{ product.name }}</h2>
        
        <!-- Pricing Block -->
        <div class="flex items-baseline gap-2 mb-2">
          <span class="text-xl font-extrabold text-success">${{ discountedPrice.toFixed(2) }}</span>
          <span v-if="product.discount > 0" class="text-sm line-through text-base-content/40">${{ product.price.toFixed(2) }}</span>
        </div>

        <!-- Real-time stock display status for students to observe store sync -->
        <div class="text-xs font-semibold mb-4">
          Stock: 
          <span :class="product.stock > 0 ? 'text-success' : 'text-error'">
            {{ product.stock > 0 ? `${product.stock} left` : 'Out of Stock' }}
          </span>
        </div>
      </div>
      
      <!-- Multi-action layouts: View details OR Add directly to cart -->
      <div class="card-actions mt-auto flex flex-col gap-2 w-full">
        <div class="flex gap-2 w-full">
          <button @click="goToDetails" class="btn btn-outline btn-primary btn-xs flex-1 rounded-xl transition-all">
            Details
          </button>
          <!-- Disable action if stock reaches 0 -->
          <button 
            @click.stop="cartStore.addToCart(product)" 
            :disabled="product.stock <= 0"
            class="btn btn-secondary btn-xs flex-1 rounded-xl transition-all"
          >
            {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
