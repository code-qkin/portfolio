<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
    <h1 class="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-primary mb-8">Work</h1>
    <p class="font-body-lg text-body-lg text-secondary mb-12">
      Here are some of my recent projects.
    </p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <router-link 
        v-for="project in projects" 
        :key="project.slug"
        :to="`/work/${project.slug}`"
        class="group block bg-[#0F1115] h-64 border border-outline-variant/30 overflow-hidden relative flex items-center justify-center"
      >
        <img v-if="project.images[0] !== '/screen.png'" :src="project.images[0]" :alt="project.title" @error="(e) => e.target.src = '/screen.png'" class="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" />
        <h2 v-else class="font-display-lg text-[3rem] md:text-[4rem] font-black text-white opacity-10 tracking-tighter uppercase group-hover:scale-105 transition-all duration-700">{{ project.title }}</h2>
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6">
          <h3 class="font-headline-md text-white group-hover:text-primary-fixed-dim transition-colors">{{ project.title }}</h3>
          <div class="flex gap-2 mt-2 flex-wrap">
            <span class="text-xs text-white/80 font-label-caps" v-for="tech in project.techStack.slice(0,2)" :key="tech">{{ tech }}</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { projects } from '../data/projects'
</script>
