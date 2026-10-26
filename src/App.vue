<script setup>
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-on-background selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
    <NavBar />
    
    <main class="flex-grow pt-28 md:pt-36">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<style>
/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}
</style>
