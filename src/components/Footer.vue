<template>
  <footer class="bg-[#FBF8FF] dark:bg-[#0F1115] border-t border-black/5 dark:border-white/10 w-full py-16 transition-colors duration-200">
    <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-2">
          <span class="font-display-xl-mobile text-lg font-bold tracking-tight text-primary dark:text-white">Abubakr</span>
          <span class="text-xs text-[#5D5E60] font-label-caps">/ Full-Stack Engineer</span>
        </div>
        <p class="text-xs text-[#76777B] font-body-md">
          © {{ new Date().getFullYear() }} Abubakr. Built with Vue 3, Vite & Tailwind CSS.
        </p>
      </div>

      <nav class="flex flex-wrap gap-6 md:gap-8 font-label-caps text-xs uppercase tracking-wider">
        <a class="text-[#5D5E60] hover:text-[#0055FF] transition-colors duration-200 flex items-center gap-1.5" href="mailto:alabiabubakr2020@gmail.com">
          <span>Email</span>
          <span class="material-symbols-outlined text-xs">arrow_outward</span>
        </a>
        <a class="text-[#5D5E60] hover:text-[#0055FF] transition-colors duration-200 flex items-center gap-1.5" href="https://github.com/code-qkin" target="_blank" rel="noopener noreferrer">
          <span>GitHub</span>
          <span class="material-symbols-outlined text-xs">arrow_outward</span>
        </a>
        <a class="text-[#5D5E60] hover:text-[#0055FF] transition-colors duration-200 flex items-center gap-1.5" href="https://wa.me/2349013545717" target="_blank" rel="noopener noreferrer">
          <span>WhatsApp</span>
          <span class="material-symbols-outlined text-xs">arrow_outward</span>
        </a>
        <router-link to="/contact" class="text-[#5D5E60] hover:text-[#0055FF] transition-colors duration-200">
          Contact Form
        </router-link>
      </nav>
    </div>
  </footer>
</template>

<script setup>
</script>
