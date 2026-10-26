<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24">
    <!-- Hero / Introduction -->
    <section class="mb-16 md:mb-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-widest text-[#76777B] mb-4">
          <span>About Me</span>
          <span>·</span>
          <span>Full-Stack Engineer</span>
        </div>
        <h1 class="font-display-xl-mobile md:font-display-xl text-3xl md:text-5xl font-bold tracking-tight text-[#0F1115] dark:text-white leading-[1.15] mb-8">
          Designing and scaling web systems with architectural precision.
        </h1>
        
        <div class="space-y-6 text-base md:text-lg text-[#5D5E60] leading-relaxed">
          <p>
            I am <span class="text-[#0F1115] dark:text-white font-semibold">Abubakr</span>, a full-stack software engineer dedicated to building scalable, resilient, and high-performance digital products. My engineering background bridges robust backend architectures with lightning-fast, reactive user interfaces.
          </p>
          <p>
            Over the course of my work, I've architected high-concurrency transit applications like <strong class="text-[#0F1115] dark:text-white">CampusGo</strong>, automated commercial repair portals like <strong class="text-[#0F1115] dark:text-white">FaroukTechWorld</strong>, and engineered type-safe e-commerce solutions with <strong class="text-[#0F1115] dark:text-white">TechMart</strong>. I leverage modern enterprise stacks—including React, Vue 3, Next.js, Laravel, Firebase, and Supabase—to solve real-world logistical and business bottlenecks.
          </p>
          <p>
            My approach is grounded in clean code principles: clear data ownership, minimal runtime overhead, defensive error boundaries, and interfaces that feel effortless to navigate.
          </p>
        </div>
      </div>
    </section>

    <!-- Status & Availability Card -->
    <section class="mb-20">
      <div class="bg-[#0F1115] text-white p-6 md:p-10 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span class="font-label-caps text-xs uppercase tracking-wider text-[#0055FF] block mb-2 font-semibold">Current Availability</span>
          <div class="flex items-center gap-3">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0055FF] opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-[#0055FF]"></span>
            </span>
            <h2 class="text-xl md:text-2xl font-bold tracking-tight">Accepting New Projects & Contracts</h2>
          </div>
          <p class="text-white/60 text-sm mt-2 max-w-xl">
            Available for full-stack development, frontend architecture, and technical consulting.
          </p>
        </div>
        <div class="flex items-center gap-4">
          <router-link to="/contact" class="font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0055FF] text-white px-6 py-3.5 hover:bg-blue-600 transition-colors">
            Get In Touch
          </router-link>
          <a href="https://wa.me/2349013545717" target="_blank" class="font-label-caps text-xs uppercase tracking-wider font-semibold border border-white/20 text-white px-6 py-3.5 hover:bg-white/10 transition-colors">
            WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- Technical Capabilities Grid -->
    <section class="mb-24">
      <div class="mb-10 pb-4 border-b border-black/10 dark:border-white/10">
        <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Expertise</span>
        <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">Technical Capabilities</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-for="cat in skillsData" :key="cat.category" class="bg-[#FBF8FF] dark:bg-white/5 border border-black/10 dark:border-white/10 p-6 md:p-8">
          <h3 class="text-lg font-bold text-[#0F1115] dark:text-white mb-4 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#0055FF]"></span>
            <span>{{ cat.category }}</span>
          </h3>
          <div class="flex flex-wrap gap-2">
            <span 
              v-for="skill in cat.skills" 
              :key="skill"
              class="px-3 py-1.5 border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/5 font-label-caps text-xs text-[#0F1115] dark:text-white rounded-sm"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Engineering Principles -->
    <section class="mb-24">
      <div class="mb-10 pb-4 border-b border-black/10 dark:border-white/10">
        <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Methodology</span>
        <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">How I Build Software</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="border border-black/10 dark:border-white/10 p-6 bg-[#F4F2FD] dark:bg-white/5">
          <span class="text-xs font-label-caps text-[#0055FF] font-bold block mb-2">01 / ARCHITECTURE</span>
          <h4 class="text-lg font-bold text-[#0F1115] dark:text-white mb-2">Decoupled & Scalable</h4>
          <p class="text-sm text-[#5D5E60] leading-relaxed">
            Planning schemas, API contracts, and state boundaries before writing features. Making sure systems can grow without messy rewrites.
          </p>
        </div>

        <div class="border border-black/10 dark:border-white/10 p-6 bg-[#F4F2FD] dark:bg-white/5">
          <span class="text-xs font-label-caps text-[#0055FF] font-bold block mb-2">02 / PERFORMANCE</span>
          <h4 class="text-lg font-bold text-[#0F1115] dark:text-white mb-2">Sub-Second Interactions</h4>
          <p class="text-sm text-[#5D5E60] leading-relaxed">
            Aggressive bundle tree-shaking, responsive asset caching, and optimistic UI updates to ensure apps feel instant on any connection.
          </p>
        </div>

        <div class="border border-black/10 dark:border-white/10 p-6 bg-[#F4F2FD] dark:bg-white/5">
          <span class="text-xs font-label-caps text-[#0055FF] font-bold block mb-2">03 / MAINTAINABILITY</span>
          <h4 class="text-lg font-bold text-[#0F1115] dark:text-white mb-2">Clean, Documented Code</h4>
          <p class="text-sm text-[#5D5E60] leading-relaxed">
            Writing strictly typed TypeScript, modular components, and comprehensive commit histories so teams can collaborate without friction.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { skillsData } from '../data/projects'
</script>
