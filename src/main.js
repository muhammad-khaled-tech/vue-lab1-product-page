import { createApp } from 'vue'
import { createPinia } from 'pinia' // Import the Pinia store creator
import './index.css'
import App from './App.vue'
import router from './router'

// Initialize the Vue application
const app = createApp(App)

// Instantiate and register Pinia for global state management
const pinia = createPinia()
app.use(pinia)

// Register the Vue Router for multi-page routing
app.use(router)

// Mount the app to the DOM element with ID 'app'
app.mount('#app')

