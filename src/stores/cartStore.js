import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage'
import { useProductStore } from './productStore'

/**
 * Cart Store (Pinia)
 * Manages shopping cart products, local storage persistence, item counts, and cost sums.
 */
export const useCartStore = defineStore('cart', () => {
  // Use custom local storage composable to keep the cart persistent across page reloads
  // State: items is a reactive array of objects matching the shape: { product: Object, quantity: number }
  const items = useLocalStorage('cart', [])

  // Access the productStore to decrease database stock when adding items to the cart
  const productStore = useProductStore()

  /**
   * Getter: Calculates total number of units in the cart.
   */
  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  /**
   * Getter: Computes total price of all cart items (taking discounts into account).
   */
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => {
      // Calculate discounted price for each item
      const discountedPrice = item.product.price - (item.product.price * item.product.discount) / 100
      return total + (discountedPrice * item.quantity)
    }, 0)
  })

  /**
   * Action: Adds a product to the cart.
   * If the item already exists in the cart, increments quantity. Otherwise, adds it as a new line item.
   * Decreases product stock at database level using productStore.
   * 
   * @param {Object} product - The complete product object to add
   */
  function addToCart(product) {
    // Check if the product has available stock before pushing
    if (product.stock <= 0) {
      console.warn(`Cannot add "${product.name}" to cart. Stock is empty.`)
      return
    }

    // Find if the item is already added to the cart array
    const existingItem = items.value.find(item => item.product.id === product.id)

    if (existingItem) {
      // Item exists, increment its cart quantity
      existingItem.quantity++
      
      // Also update the local copy of the product object to keep prices and stock in sync
      existingItem.product.stock--
    } else {
      // Item is new, push a new structure. We clone the product so we don't accidentally link stock updates.
      items.value.push({
        product: { ...product, stock: product.stock - 1 },
        quantity: 1
      })
    }

    // Crucial requirement: Sync database stock reduction via productStore action
    productStore.decreaseStock(product.id)
  }

  /**
   * Action: Removes a product completely from the cart by its ID.
   * 
   * @param {number} productId - The unique ID of the product to remove
   */
  function removeFromCart(productId) {
    // Filter out the line item matches the product id
    items.value = items.value.filter(item => item.product.id !== productId)
  }

  /**
   * Action: Empties the cart completely.
   */
  function clearCart() {
    items.value = []
  }

  // Return the reactive states, getters, and action methods to the Pinia register
  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart
  }
})
