<script setup>
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavBar />
    
    <main class="flex-grow pt-[160px] md:pt-[240px]">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<style>
/* Any global transitions or styles could go here if needed */
</style>
