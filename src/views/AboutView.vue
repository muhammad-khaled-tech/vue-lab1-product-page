<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log("AboutView mounted")
})

onUnmounted(() => {
  console.log("AboutView unmounted")
})
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <div class="card bg-base-100 shadow-2xl rounded-3xl overflow-hidden border border-base-200 p-8 text-center relative">
      <div class="absolute -top-12 -left-12 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
      <div class="absolute -bottom-12 -right-12 w-40 h-40 bg-secondary/10 rounded-full blur-2xl"></div>
      
      <div class="avatar placeholder mb-6">
        <div class="bg-primary text-primary-content rounded-full w-20 shadow-lg ring ring-primary ring-offset-base-100 ring-offset-2 mx-auto">
          <span class="text-2xl font-black">MK</span>
        </div>
      </div>
      
      <h2 class="text-3xl font-black mb-1 text-base-content">Mohamed Khaled</h2>
      <p class="text-primary font-bold mb-6">Information Technology Institute (ITI)</p>
      
      <div class="divider">Course Info</div>
      
      <div class="bg-base-200/50 rounded-2xl p-4 mb-6">
        <h4 class="font-bold text-base-content/80">Track & Course</h4>
        <p class="text-sm font-semibold text-base-content/60 mt-1">Open Source Applications Development — Vue.js Lab 2</p>
      </div>
      
      <p class="text-base-content/70 leading-relaxed max-w-md mx-auto">
        This Single Page Application represents the evolution of our first Vue project into a multi-page routing experience. Built with Vite, Vue 3, Vue Router 4, DaisyUI, and Tailwind CSS, it demonstrates component composition, clean reactive data flows, state inheritance, and precise lifecycle tracking.
      </p>
    </div>
  </div>
</template>
