<template>
  <div class="pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
    <div v-if="project">
      
      <!-- Back Link -->
      <div class="mb-8">
        <router-link to="/work" class="inline-flex items-center gap-2 font-body-md text-body-md font-semibold text-secondary hover:text-primary transition-colors">
          <span class="material-symbols-outlined text-sm">arrow_back</span>
          Back to Work
        </router-link>
      </div>

      <!-- Project Hero Image -->
      <section class="mb-16">
        <div class="relative w-full aspect-[21/9] bg-[#0F1115] overflow-hidden border border-outline-variant/30 rounded-md flex items-center justify-center">
          <img v-if="project.images[0] !== '/screen.png'" :src="project.images[0]" :alt="project.title" @error="(e) => e.target.src = '/screen.png'" class="object-cover w-full h-full">
          <h1 v-else class="font-display-xl text-[4rem] md:text-[8rem] font-black text-white opacity-10 tracking-tighter uppercase px-8 text-center">{{ project.title }}</h1>
        </div>
      </section>

      <!-- Project Header & Meta -->
      <section class="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-16 md:mb-24">
        <div class="col-span-1 md:col-span-8">
          <h1 class="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-primary mb-6">
            {{ project.title }}
          </h1>
          <p class="font-body-lg text-body-lg text-secondary max-w-3xl">
            {{ project.longDescription || project.description }}
          </p>
        </div>
        <div class="col-span-1 md:col-span-4 mt-8 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0 md:border-l border-outline-variant/30 md:pl-12 flex flex-col gap-8">
          <div>
            <h3 class="font-label-caps text-label-caps text-outline mb-2">Role</h3>
            <p class="font-body-md text-body-md text-primary">{{ project.role || 'Developer' }}</p>
          </div>
          <div>
            <h3 class="font-label-caps text-label-caps text-outline mb-2">Year</h3>
            <p class="font-body-md text-body-md text-primary">{{ project.year || '2023' }}</p>
          </div>
          <div>
            <h3 class="font-label-caps text-label-caps text-outline mb-3">Tech Stack</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="(tech, index) in project.techStack" :key="index" class="px-3 py-1 bg-surface-variant border border-outline-variant/50 font-label-sm text-label-sm text-on-surface-variant rounded-sm">
                {{ tech }}
              </span>
            </div>
          </div>
          <div v-if="project.link">
            <h3 class="font-label-caps text-label-caps text-outline mb-3">Live Site</h3>
            <a :href="project.link" target="_blank" class="inline-flex items-center gap-2 font-body-md text-body-md font-semibold text-primary hover:text-tertiary transition-colors">
              Visit Website
              <span class="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
          <div v-else>
            <h3 class="font-label-caps text-label-caps text-outline mb-3">Live Site</h3>
            <span class="font-body-md text-body-md text-secondary italic">Private Project</span>
          </div>
        </div>
      </section>

      <!-- Key Features -->
      <section v-if="project.features && project.features.length > 0" class="mb-16 md:mb-24 border-t border-outline-variant/30 pt-16">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div class="col-span-1 md:col-span-4 mb-8 md:mb-0">
            <h2 class="font-headline-lg text-headline-lg text-primary">Key Features</h2>
          </div>
          <div class="col-span-1 md:col-span-8">
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <li v-for="(feature, index) in project.features" :key="index" class="flex items-start gap-4 p-6 bg-surface border border-outline-variant/30 rounded-md shadow-sm">
                <span class="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                <span class="font-body-md text-body-md text-secondary">{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Project Gallery -->
      <section v-if="project.images && project.images.length > 1" class="mb-16 md:mb-24 border-t border-outline-variant/30 pt-16">
        <h2 class="font-headline-lg text-headline-lg text-primary mb-8">Gallery</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div v-for="(img, index) in project.images.slice(1)" :key="index" class="relative w-full aspect-video bg-surface-variant overflow-hidden border border-outline-variant/30 rounded-md">
            <img :src="img" :alt="project.title + ' screenshot ' + (index + 2)" @error="(e) => e.target.src = '/screen.png'" class="object-cover w-full h-full">
          </div>
        </div>
      </section>

    </div>
    
    <div v-else class="py-24 text-center">
      <h1 class="font-display-xl-mobile text-display-xl-mobile text-primary mb-4">Project Not Found</h1>
      <router-link to="/work" class="inline-flex font-body-md text-body-md font-semibold text-primary underline hover:opacity-70 transition-opacity">
        ← Back to Work
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'

const route = useRoute()

const project = computed(() => {
  return projects.find(p => p.slug === route.params.slug)
})
</script>
