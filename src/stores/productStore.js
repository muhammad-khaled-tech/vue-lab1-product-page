import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useApi } from '../composables/useApi'

/**
 * Product Store (Pinia)
 * Manages the list of products, mock API requests, and inventory stock changes.
 */
export const useProductStore = defineStore('products', () => {
  // Initialize generic useApi composable targeting the products route
  const api = useApi('http://localhost:3000/products')

  // Explicit state variables (simple Vue refs for clarity)
  const products = ref([])
  const loading = ref(false)
  const error = ref('')

  /**
   * Action: Fetches all products from the mock API and updates the local state.
   */
  async function fetchProducts() {
    loading.value = true
    error.value = ''
    try {
      // Trigger the composable action
      await api.getAll()
      
      // Update local store refs with the composable outcomes
      if (api.error.value) {
        error.value = api.error.value
      } else {
        products.value = api.data.value
      }
    } catch (err) {
      error.value = err.message || 'Failed to fetch products from backend.'
    } finally {
      loading.value = false
    }
  }

  /**
   * Action: Decreases stock for a given product locally, then saves the complete updated item to the API.
   * 
   * @param {number} productId - The unique ID of the product
   */
  async function decreaseStock(productId) {
    // Find the item inside our active products list
    const product = products.value.find(p => p.id === productId)
    
    if (product) {
      if (product.stock > 0) {
        // Decrease quantity locally
        product.stock--

        // Invoke PUT request to save the complete updated object state to json-server
        await api.update(productId, product)

        // Capture any network errors if they occur during synchronization
        if (api.error.value) {
          error.value = api.error.value
          console.error(`Failed to sync stock decrement to backend for ID ${productId}`)
        }
      } else {
        console.warn(`Attempted to decrease stock for product ID ${productId} but stock is already 0.`)
      }
    } else {
      console.error(`Product with ID ${productId} not found in store state during decreaseStock action.`)
    }
  }

  /**
   * Getter: Retrieves a single product by its unique ID.
   * Returns a function that components can execute with an ID.
   */
  const getProductById = computed(() => {
    return (id) => products.value.find(p => p.id === parseInt(id))
  })

  // Return the states, getters, and actions so Vue components can access them
  return {
    products,
    loading,
    error,
    fetchProducts,
    decreaseStock,
    getProductById
  }
})
