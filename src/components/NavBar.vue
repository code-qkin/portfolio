<template>
  <header class="fixed top-0 w-full z-50 bg-[#FBF8FF]/85 dark:bg-[#0F1115]/85 backdrop-blur-md border-b border-black/5 dark:border-white/10 transition-colors duration-200">
    <div class="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      <router-link @click="isOpen = false" to="/" class="font-display-xl-mobile text-2xl font-bold tracking-tight text-primary dark:text-white hover:opacity-75 transition-opacity duration-200 z-50 flex items-center gap-2">
        <span>Abubakr</span>
        <span class="inline-block w-2 h-2 rounded-full bg-[#0055FF]"></span>
      </router-link>
      
      <!-- Desktop Nav -->
      <nav class="hidden md:flex gap-8 items-center">
        <router-link to="/" class="font-label-caps text-xs uppercase tracking-wider pb-1 cursor-pointer transition-colors duration-200 text-[#5D5E60] hover:text-[#0F1115] dark:hover:text-white" exact-active-class="!text-[#0F1115] dark:!text-white border-b-2 border-[#0055FF] font-semibold">Home</router-link>
        <router-link to="/work" class="font-label-caps text-xs uppercase tracking-wider pb-1 cursor-pointer transition-colors duration-200 text-[#5D5E60] hover:text-[#0F1115] dark:hover:text-white" active-class="!text-[#0F1115] dark:!text-white border-b-2 border-[#0055FF] font-semibold">Work</router-link>
        <router-link to="/about" class="font-label-caps text-xs uppercase tracking-wider pb-1 cursor-pointer transition-colors duration-200 text-[#5D5E60] hover:text-[#0F1115] dark:hover:text-white" active-class="!text-[#0F1115] dark:!text-white border-b-2 border-[#0055FF] font-semibold">About</router-link>
        <router-link to="/contact" class="font-label-caps text-xs uppercase tracking-wider pb-1 cursor-pointer transition-colors duration-200 text-[#5D5E60] hover:text-[#0F1115] dark:hover:text-white" active-class="!text-[#0F1115] dark:!text-white border-b-2 border-[#0055FF] font-semibold">Contact</router-link>
      </nav>

      <!-- Desktop Hire Me Button -->
      <div class="hidden md:flex items-center gap-4">
        <router-link to="/contact" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-5 py-2.5 hover:bg-[#0055FF] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group">
          <span>Hire Me</span>
          <span class="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-1">arrow_forward</span>
        </router-link>
      </div>

      <!-- Mobile Menu Toggle Button -->
      <button @click="isOpen = !isOpen" class="md:hidden text-primary dark:text-white z-50 p-2 focus:outline-none" aria-label="Toggle navigation menu">
        <span class="material-symbols-outlined text-2xl">{{ isOpen ? 'close' : 'menu' }}</span>
      </button>

      <!-- Mobile Nav Dropdown Modal -->
      <div v-if="isOpen" class="fixed inset-0 top-0 bg-[#FBF8FF]/95 dark:bg-[#0F1115]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-6 md:hidden h-screen px-6">
        <router-link @click="isOpen = false" to="/" class="text-3xl font-bold tracking-tight text-primary dark:text-white" exact-active-class="text-[#0055FF]">Home</router-link>
        <router-link @click="isOpen = false" to="/work" class="text-3xl font-bold tracking-tight text-primary dark:text-white" active-class="text-[#0055FF]">Work</router-link>
        <router-link @click="isOpen = false" to="/about" class="text-3xl font-bold tracking-tight text-primary dark:text-white" active-class="text-[#0055FF]">About</router-link>
        <router-link @click="isOpen = false" to="/contact" class="text-3xl font-bold tracking-tight text-primary dark:text-white" active-class="text-[#0055FF]">Contact</router-link>
        
        <div class="pt-6 w-full max-w-xs flex flex-col gap-3">
          <router-link @click="isOpen = false" to="/contact" class="w-full text-center font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0F1115] text-white py-4 hover:bg-[#0055FF] transition-colors duration-200">
            Hire Me &rarr;
          </router-link>
          <a href="https://wa.me/2349013545717" target="_blank" class="w-full text-center font-label-caps text-xs uppercase tracking-wider font-semibold border border-black/20 dark:border-white/20 text-primary dark:text-white py-3.5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
</script>
