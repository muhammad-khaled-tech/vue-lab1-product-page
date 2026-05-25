<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cartStore' // Import Pinia cart store

// Instantiate our shopping cart store
const cartStore = useCartStore()

/**
 * Computes individual discounted price for item display.
 */
function getItemDiscountedPrice(product) {
  return product.price - (product.price * product.discount) / 100
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 pb-12">
    <!-- Header Title block -->
    <h2 class="text-3xl font-black tracking-tight mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
      Shopping Cart
    </h2>

    <!-- Dynamic Layout depending on cart items length -->
    <div v-if="cartStore.items.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Shopping Cart Items List Table (Left 2 columns on desktop) -->
      <div class="lg:col-span-2 space-y-4">
        <div class="card bg-base-100 shadow-xl rounded-3xl border border-base-200 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="table table-lg w-full">
              <thead>
                <tr class="text-base-content/50 border-b border-base-200">
                  <th>Product</th>
                  <th>Quantity</th>
                  <th class="text-right">Price</th>
                  <th class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  v-for="item in cartStore.items" 
                  :key="item.product.id" 
                  class="hover:bg-base-200/40 border-b border-base-100 transition-colors"
                >
                  <!-- Product thumbnail and metadata info -->
                  <td>
                    <div class="flex items-center gap-4">
                      <div class="avatar">
                        <div class="w-16 h-16 rounded-2xl shadow-md border border-base-200 overflow-hidden">
                          <img :src="item.product.image" :alt="item.product.name" />
                        </div>
                      </div>
                      <div>
                        <RouterLink 
                          :to="`/product/${item.product.id}`" 
                          class="font-black text-base hover:text-primary transition-colors hover:underline"
                        >
                          {{ item.product.name }}
                        </RouterLink>
                        <div class="flex gap-1.5 mt-1">
                          <span v-if="item.product.badge" class="badge badge-xs badge-success font-bold">
                            {{ item.product.badge }}
                          </span>
                          <span v-if="item.product.discount > 0" class="badge badge-xs badge-outline badge-error font-medium">
                            Save {{ item.product.discount }}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <!-- Quantity -->
                  <td>
                    <span class="font-extrabold text-lg px-2 bg-base-200 rounded-xl py-1 text-base-content/85">
                      {{ item.quantity }}
                    </span>
                  </td>
                  
                  <!-- Price calculation -->
                  <td class="text-right font-black text-success text-lg">
                    ${{ (getItemDiscountedPrice(item.product) * item.quantity).toFixed(2) }}
                  </td>
                  
                  <!-- Remove Action -->
                  <td class="text-center">
                    <button 
                      @click="cartStore.removeFromCart(item.product.id)" 
                      class="btn btn-circle btn-ghost btn-sm text-error hover:bg-error/10 hover:scale-105 active:scale-95 transition-all"
                      aria-label="Remove item"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <!-- Cart Controls (Clear action) -->
        <div class="flex justify-between items-center px-2">
          <button 
            @click="cartStore.clearCart" 
            class="btn btn-outline btn-error btn-sm rounded-xl font-bold transition-all hover:scale-102"
          >
            Clear Entire Cart
          </button>
          <RouterLink to="/" class="btn btn-link btn-sm text-primary font-bold decoration-transparent hover:underline">
            ← Continue Shopping
          </RouterLink>
        </div>
      </div>
      
      <!-- Cart Summary Card (Right 1 column on desktop) -->
      <div class="lg:col-span-1">
        <div class="card bg-base-100 shadow-xl rounded-3xl border border-base-200 p-6 sticky top-28 space-y-6">
          <h3 class="text-xl font-black border-b border-base-200 pb-3">Order Summary</h3>
          
          <div class="space-y-3 font-semibold text-sm">
            <div class="flex justify-between text-base-content/60">
              <span>Total Items:</span>
              <span>{{ cartStore.totalItems }} units</span>
            </div>
            <div class="flex justify-between text-base-content/60">
              <span>Shipping & Tax:</span>
              <span class="text-success uppercase font-bold">Free</span>
            </div>
            <div class="divider my-1"></div>
            <div class="flex justify-between items-baseline">
              <span class="text-base font-black">Estimated Total:</span>
              <span class="text-2xl font-black text-success">${{ cartStore.totalPrice.toFixed(2) }}</span>
            </div>
          </div>
          
          <button 
            @click="alert('Checkout feature coming soon! Thank you for purchasing Cozy Kicks.')" 
            class="btn btn-primary w-full text-lg font-bold rounded-2xl hover:scale-102 active:scale-98 transition-all shadow-lg shadow-primary/20"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

    </div>

    <!-- Beautiful Empty State template when cart has 0 items -->
    <div v-else class="text-center py-16 card bg-base-100 shadow-2xl rounded-3xl border border-base-200 max-w-lg mx-auto p-8 relative overflow-hidden">
      <!-- Ambient blur gradient dots -->
      <div class="absolute -top-12 -right-12 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
      <div class="absolute -bottom-12 -left-12 w-40 h-40 bg-secondary/10 rounded-full blur-2xl"></div>

      <!-- Centered visual SVG kick icon -->
      <div class="w-20 h-20 bg-base-200 text-base-content/30 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      </div>

      <h3 class="text-2xl font-black text-base-content mb-2">Your Cart is Empty</h3>
      <p class="text-base-content/60 text-sm leading-relaxed max-w-sm mx-auto mb-8">
        It looks like you haven't added any Cozy Kicks to your cart yet. Dive back into our store to find your perfect fit!
      </p>

      <RouterLink to="/" class="btn btn-primary rounded-xl px-8 shadow-md">
        Explore Products
      </RouterLink>
    </div>
  </div>
</template>
