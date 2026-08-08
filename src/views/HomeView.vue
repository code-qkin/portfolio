<template>
  <div>
    <!-- Hero Section -->
    <section class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div class="col-span-1 md:col-span-8 flex flex-col items-start gap-6">
          <h1 class="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-primary">Hi, I'm Abubakr.<br>Full-Stack Developer</h1>
          <p class="font-body-lg text-body-lg text-secondary max-w-2xl">Specializing in building scalable web applications with React, Next.js, TypeScript, Vue, and Laravel. Focused on performance, clean architecture, and seamless user experiences.</p>
          <div class="pt-4 flex gap-4">
            <router-link to="/work" class="inline-flex font-body-md text-body-md font-semibold bg-[#0F1115] text-white px-8 py-4 hover:bg-[#0055FF] transition-colors duration-200">
                View Work
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Project Section -->
    <section class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
      <router-link to="/work/campusgo" class="block group cursor-pointer">
        <div class="relative w-full aspect-[4/3] md:aspect-[21/9] bg-surface-variant overflow-hidden mb-6 rounded-md">
          <img class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out" src="/campusgo.png" @error="(e) => e.target.src = '/screen.png'" alt="Featured project screenshot">
        </div>
        <div class="flex flex-col gap-2">
          <span class="font-label-caps text-label-caps text-secondary">Featured Project</span>
          <h2 class="font-headline-lg text-headline-lg text-primary group-hover:text-outline transition-colors duration-200">CampusGo</h2>
        </div>
      </router-link>
    </section>
  </div>
</template>

<script setup>
</script>
