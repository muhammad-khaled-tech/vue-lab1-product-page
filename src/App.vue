<script setup>
import { ref, computed } from 'vue'

const product = ref({
  id: 1,
  name: 'Cozy Sneakers',
  description: 'High-quality sneakers that go with everything you wear.',
  image: 'https://placehold.co/600x400/e2e8f0/475569?text=Cozy+Sneakers',
  badge: 'NEW',
  price: 120,
  discount: 20,
  tags: ['Fashion', 'Casual', 'Sport'],
  isAvailable: true,
})

const relatedProducts = ref([
  {
    id: 2,
    name: 'Running Shoes',
    price: 90,
    discount: 10,
    image: 'https://placehold.co/400x300/e2e8f0/475569?text=Running+Shoes',
  },
  {
    id: 3,
    name: 'Casual Boots',
    price: 150,
    discount: 0,
    image: 'https://placehold.co/400x300/e2e8f0/475569?text=Casual+Boots',
  },
  {
    id: 4,
    name: 'Flip Flops',
    price: 30,
    discount: 50,
    image: 'https://placehold.co/400x300/e2e8f0/475569?text=Flip+Flops',
  },
])

const discountedPrice = computed(() => {
  return product.value.price - (product.value.price * product.value.discount) / 100
})

function getDiscountedPrice(item) {
  return item.price - (item.price * item.discount) / 100
}

const badgeClass = computed(() => {
  switch (product.value.badge) {
    case 'NEW': return 'badge-success'
    case 'SALE': return 'badge-error'
    case 'HOT': return 'badge-warning'
    default: return 'badge-info'
  }
})
</script>

<template>
  <div class="min-h-screen bg-base-200 p-6">
    <div class="max-w-5xl mx-auto">

      <div class="card lg:card-side bg-base-100 shadow-xl mb-10">
        <figure class="lg:w-1/2">
          <div class="relative w-full h-full">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover"
            />
  
            <div
              v-if="product.badge"
              :class="['badge badge-lg absolute top-4 left-4 font-semibold', badgeClass]"
            >
              {{ product.badge }}
            </div>
  
            <div
              v-if="!product.isAvailable"
              class="absolute inset-0 bg-black/50 flex items-center justify-center"
            >
              <span class="badge badge-error badge-lg text-white font-bold text-base px-5 py-3">
                Out of Stock
              </span>
            </div>
          </div>
        </figure>

        <div class="card-body lg:w-1/2">
          <h2 class="card-title text-2xl">{{ product.name }}</h2>
          <p class="text-base-content/70">{{ product.description }}</p>

          <div class="flex flex-wrap gap-2 my-2">
            <span
              v-for="tag in product.tags"
              :key="tag"
              class="badge badge-outline"
            >
              {{ tag }}
            </span>
          </div>

          <div class="flex items-center gap-3 mt-2">
            <span class="text-2xl font-bold text-success">
              ${{ discountedPrice.toFixed(2) }}
            </span>
            <span
              v-if="product.discount > 0"
              class="text-base-content/40 line-through text-lg"
            >
              ${{ product.price.toFixed(2) }}
            </span>
            <span v-if="product.discount > 0" class="badge badge-sm badge-error">
              -{{ product.discount }}%
            </span>
          </div>

          <div class="card-actions mt-4">
            <button
              class="btn btn-primary w-full"
              :disabled="!product.isAvailable"
            >
              {{ product.isAvailable ? 'Buy Now' : 'Unavailable' }}
            </button>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold mb-4">Related Products</h3>
      <div class="flex gap-4 overflow-x-auto pb-4">
        <div
          v-for="item in relatedProducts"
          :key="item.id"
          class="card bg-base-100 shadow-md min-w-[220px] flex-shrink-0"
        >
          <figure>
            <img
              :src="item.image"
              :alt="item.name"
              class="w-full"
            />
          </figure>
          <div class="card-body p-4">
            <h4 class="font-semibold">{{ item.name }}</h4>
            <div class="flex items-center gap-2">
              <span class="text-success font-bold">
                ${{ getDiscountedPrice(item).toFixed(2) }}
              </span>
              <span
                v-if="item.discount > 0"
                class="text-sm text-base-content/40 line-through"
              >
                ${{ item.price.toFixed(2) }}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
