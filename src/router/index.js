import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductView from '../views/ProductView.vue'
import AboutView from '../views/AboutView.vue'
import CartView from '../views/CartView.vue' // Import the new Cart page view

// Define page routes mapped to respective View components
const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/product/:id',
    name: 'Product',
    component: ProductView
  },
  {
    path: '/cart',
    name: 'Cart',
    component: CartView // Maps to the interactive shopping cart
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  }
]

// Construct the router instance with HTML5 standard web history tracking
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
