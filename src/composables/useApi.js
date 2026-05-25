import { ref } from 'vue'

/**
 * Generic Composable for handling REST API calls.
 * Implements a simple reactivity system for loading, error, and response data states.
 * 
 * @param {string} baseURL - The base endpoint URL for the API (e.g. 'http://localhost:3000/products')
 */
export function useApi(baseURL) {
  // Reactive state properties
  const data = ref([])     // Holds the response body (list or single item)
  const error = ref('')    // Holds the error message if a request fails
  const loading = ref(false) // Status indicator representing active API operations

  /**
   * Helper function to reset state variables before launching a request.
   */
  const startRequest = () => {
    loading.value = true
    error.value = ''
  }

  /**
   * Helper function to finalize request state.
   */
  const endRequest = () => {
    loading.value = false
  }

  /**
   * Fetch all resources from the endpoint.
   */
  async function getAll() {
    startRequest()
    try {
      const response = await fetch(baseURL)
      if (!response.ok) {
        throw new Error(`Failed to fetch resources: ${response.statusText}`)
      }
      data.value = await response.json()
    } catch (err) {
      error.value = err.message || 'An error occurred while loading data.'
      console.error('API Error (getAll):', err)
    } finally {
      endRequest()
    }
  }

  /**
   * Fetch a single resource by its unique identifier.
   * 
   * @param {string|number} id - Resource identifier
   */
  async function getOne(id) {
    startRequest()
    try {
      const response = await fetch(`${baseURL}/${id}`)
      if (!response.ok) {
        throw new Error(`Failed to fetch resource ID ${id}: ${response.statusText}`)
      }
      data.value = await response.json()
    } catch (err) {
      error.value = err.message || `An error occurred while loading resource ${id}.`
      console.error(`API Error (getOne - ${id}):`, err)
    } finally {
      endRequest()
    }
  }

  /**
   * Update a resource using HTTP PUT (replaces the resource entirely with the full object).
   * 
   * @param {string|number} id - Resource identifier
   * @param {Object} fullObject - The updated complete resource details
   */
  async function update(id, fullObject) {
    startRequest()
    try {
      const response = await fetch(`${baseURL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(fullObject)
      })
      if (!response.ok) {
        throw new Error(`Failed to update resource ID ${id}: ${response.statusText}`)
      }
      const updatedData = await response.json()
      
      // If our current state has an array, update the specific item, otherwise replace data
      if (Array.isArray(data.value)) {
        const index = data.value.findIndex(item => item.id === id)
        if (index !== -1) {
          data.value[index] = updatedData
        }
      } else {
        data.value = updatedData
      }
    } catch (err) {
      error.value = err.message || `An error occurred while updating resource ${id}.`
      console.error(`API Error (update - ${id}):`, err)
    } finally {
      endRequest()
    }
  }

  // Expose the reactive states and async actions to components or stores
  return {
    data,
    error,
    loading,
    getAll,
    getOne,
    update
  }
}
