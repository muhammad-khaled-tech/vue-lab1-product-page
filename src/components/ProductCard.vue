<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  product: { type: Object, required: true }
})

const router = useRouter()

onMounted(() => console.log("ProductCard mounted"))
onUnmounted(() => console.log("ProductCard unmounted"))

const badgeClass = computed(() => {
  if (props.product.badge === 'SALE') return 'badge-error'
  if (props.product.badge === 'NEW') return 'badge-success'
  return 'badge-primary'
})

const discountedPrice = computed(() => {
  return props.product.price - (props.product.price * props.product.discount) / 100
})

function goToDetails() {
  router.push(`/product/${props.product.id}`)
}
</script>

<template>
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
        <div class="flex items-baseline gap-2 mb-4">
          <span class="text-xl font-extrabold text-success">${{ discountedPrice.toFixed(2) }}</span>
          <span v-if="product.discount > 0" class="text-sm line-through text-base-content/40">${{ product.price.toFixed(2) }}</span>
        </div>
      </div>
      <div class="card-actions mt-auto">
        <button @click="goToDetails" class="btn btn-primary btn-sm w-full rounded-xl hover:scale-102 active:scale-98 transition-all">
          View Product
        </button>
      </div>
    </div>
  </div>
</template>
