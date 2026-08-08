<template>
  <header class="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 dark:border-outline/20">
    <div class="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      <router-link @click="isOpen = false" to="/" class="font-display-xl-mobile text-display-xl-mobile font-bold tracking-tighter text-primary dark:text-on-primary hover:opacity-70 transition-opacity duration-200 z-50">
        Abubakr
      </router-link>
      
      <!-- Desktop Nav -->
      <nav class="hidden md:flex gap-gutter items-center">
        <router-link to="/" class="font-label-caps text-label-caps pb-1 cursor-pointer transition-all duration-200 text-secondary dark:text-on-secondary-container hover:text-primary dark:hover:text-on-primary" exact-active-class="!text-primary dark:!text-on-primary border-b border-primary dark:border-on-primary">Home</router-link>
        <router-link to="/work" class="font-label-caps text-label-caps pb-1 cursor-pointer transition-all duration-200 text-secondary dark:text-on-secondary-container hover:text-primary dark:hover:text-on-primary" active-class="!text-primary dark:!text-on-primary border-b border-primary dark:border-on-primary">Work</router-link>
        <router-link to="/about" class="font-label-caps text-label-caps pb-1 cursor-pointer transition-all duration-200 text-secondary dark:text-on-secondary-container hover:text-primary dark:hover:text-on-primary" active-class="!text-primary dark:!text-on-primary border-b border-primary dark:border-on-primary">About</router-link>
        <router-link to="/contact" class="font-label-caps text-label-caps pb-1 cursor-pointer transition-all duration-200 text-secondary dark:text-on-secondary-container hover:text-primary dark:hover:text-on-primary" active-class="!text-primary dark:!text-on-primary border-b border-primary dark:border-on-primary">Contact</router-link>
      </nav>
      <router-link to="/contact" class="hidden md:inline-flex font-body-md text-body-md font-semibold bg-[#0F1115] text-white px-6 py-3 hover:bg-[#0055FF] transition-colors duration-200 cursor-pointer">
        Hire Me
      </router-link>

      <!-- Mobile Menu Toggle -->
      <button @click="isOpen = !isOpen" class="md:hidden text-primary z-50 p-2">
        <span class="material-symbols-outlined">{{ isOpen ? 'close' : 'menu' }}</span>
      </button>

      <!-- Mobile Nav Dropdown -->
      <div v-if="isOpen" class="fixed inset-0 top-0 bg-surface/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8 md:hidden h-screen">
        <router-link @click="isOpen = false" to="/" class="font-display-lg text-[2rem] text-primary" exact-active-class="text-[#0055FF]">Home</router-link>
        <router-link @click="isOpen = false" to="/work" class="font-display-lg text-[2rem] text-primary" active-class="text-[#0055FF]">Work</router-link>
        <router-link @click="isOpen = false" to="/about" class="font-display-lg text-[2rem] text-primary" active-class="text-[#0055FF]">About</router-link>
        <router-link @click="isOpen = false" to="/contact" class="font-display-lg text-[2rem] text-primary" active-class="text-[#0055FF]">Contact</router-link>
        <router-link @click="isOpen = false" to="/contact" class="mt-4 font-body-lg text-body-lg font-semibold bg-[#0F1115] text-white px-8 py-4 hover:bg-[#0055FF] transition-colors duration-200">
          Hire Me
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
</script>
