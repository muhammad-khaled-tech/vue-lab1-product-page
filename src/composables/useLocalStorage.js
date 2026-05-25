import { ref, watch } from 'vue'

/**
 * Custom Composable to bind a Vue reactive ref to localStorage.
 * Automatically handles data parsing, initialization, and synchronization.
 * 
 * @param {string} key - The unique localStorage key name
 * @param {*} defaultValue - Fallback value if no data exists in localStorage
 * @returns {Ref} A reactive ref synced to localStorage
 */
export function useLocalStorage(key, defaultValue) {
  // Initialize standard Vue Ref
  const storedValue = ref(defaultValue)

  // Initialize data from localStorage if it exists
  try {
    const rawData = localStorage.getItem(key)
    if (rawData !== null) {
      // Decode and parse the JSON string back into a JavaScript object/array
      storedValue.value = JSON.parse(rawData)
    } else {
      // Key does not exist, initialize localStorage with the default value
      localStorage.setItem(key, JSON.stringify(defaultValue))
    }
  } catch (error) {
    console.error(`Error initializing localStorage key "${key}":`, error)
    // Fall back to default value if parsing fails
    storedValue.value = defaultValue
  }

  // Create a deep watcher that monitors the ref and updates localStorage instantly
  watch(
    storedValue,
    (newValue) => {
      try {
        // Stringify and store the modified reactive value
        localStorage.setItem(key, JSON.stringify(newValue))
      } catch (error) {
        console.error(`Error writing key "${key}" to localStorage:`, error)
      }
    },
    { deep: true } // Crucial! Deep checking ensures changes in array/object items are caught
  )

  return storedValue
}
