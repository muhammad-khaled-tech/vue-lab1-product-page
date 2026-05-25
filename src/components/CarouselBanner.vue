<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log("CarouselBanner mounted")
})

onUnmounted(() => {
  console.log("CarouselBanner unmounted")
})
</script>

<template>
  <div class="carousel w-full rounded-3xl h-[280px] shadow-2xl mb-8 overflow-hidden relative">
    <div id="slide1" class="carousel-item relative w-full h-full">
      <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-12 text-white">
        <span class="badge badge-secondary font-bold mb-2">NEW ARRIVALS</span>
        <h2 class="text-3xl font-black tracking-tight mb-2">Unleash Ultimate Comfort</h2>
        <p class="text-white/80 max-w-sm hidden sm:block">Experience sneakers crafted with cutting-edge technology and premium aesthetics.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide3" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❮</a> 
        <a href="#slide2" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❯</a>
      </div>
    </div> 
    <div id="slide2" class="carousel-item relative w-full h-full">
      <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-12 text-white">
        <span class="badge badge-primary font-bold mb-2">LIMITED EDITION</span>
        <h2 class="text-3xl font-black tracking-tight mb-2">Express Your Style</h2>
        <p class="text-white/80 max-w-sm hidden sm:block">Vibrant colors and bold patterns designed to turn heads wherever you walk.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide1" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❮</a> 
        <a href="#slide3" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❯</a>
      </div>
    </div> 
    <div id="slide3" class="carousel-item relative w-full h-full">
      <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-12 text-white">
        <span class="badge badge-accent font-bold mb-2">SEASON SALE</span>
        <h2 class="text-3xl font-black tracking-tight mb-2">Built for Performance</h2>
        <p class="text-white/80 max-w-sm hidden sm:block">Engineered for speed, durability, and a lightweight feel that lasts all day.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide2" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❮</a> 
        <a href="#slide1" class="btn btn-circle btn-xs sm:btn-sm bg-black/40 border-none text-white hover:bg-black/60">❯</a>
      </div>
    </div>
  </div>
</template>
