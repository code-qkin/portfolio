<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24 w-full">
    <div v-if="project">
      
      <!-- Back Link -->
      <div class="mb-8">
        <router-link to="/work" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold text-[#5D5E60] hover:text-[#0055FF] transition-colors">
          <span class="material-symbols-outlined text-sm">arrow_back</span>
          <span>Back to Work Archive</span>
        </router-link>
      </div>

      <!-- Project Hero Media -->
      <section class="mb-14">
        <div class="relative w-full aspect-[21/9] bg-[#0F1115] overflow-hidden border border-black/10 dark:border-white/10 flex items-center justify-center">
          <img 
            v-if="project.images && project.images[0] !== '/screen.png'" 
            :src="project.images[0]" 
            :alt="project.title" 
            @error="(e) => e.target.src = '/screen.png'" 
            class="object-cover w-full h-full"
          >
          <div v-else class="text-center p-8">
            <span class="font-label-caps text-xs uppercase tracking-widest text-[#0055FF] block mb-2">{{ project.category }}</span>
            <h1 class="font-display-xl text-4xl md:text-8xl font-black text-white/20 tracking-tighter uppercase">{{ project.title }}</h1>
            <span class="font-label-caps text-xs text-white/50 block mt-2">Architecture & Engineering Specification</span>
          </div>
        </div>
      </section>

      <!-- Project Header & Meta -->
      <section class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-20">
        <div class="col-span-1 md:col-span-8">
          <div class="flex items-center gap-3 mb-3">
            <span class="font-label-caps text-xs uppercase tracking-wider text-[#0055FF] font-semibold">{{ project.category }}</span>
            <span class="text-[#76777B]">·</span>
            <span class="font-label-caps text-xs text-[#76777B]">{{ project.year }}</span>
          </div>

          <h1 class="font-display-xl-mobile md:font-display-xl text-3xl md:text-5xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-6">
            {{ project.title }}
          </h1>

          <p class="font-body-lg text-[#5D5E60] leading-relaxed text-base md:text-lg mb-8">
            {{ project.longDescription || project.description }}
          </p>

          <!-- Metrics Ribbon (if available) -->
          <div v-if="project.metrics && project.metrics.length > 0" class="grid grid-cols-3 gap-4 p-6 bg-[#F4F2FD] dark:bg-white/5 border border-black/10 dark:border-white/10 mb-8">
            <div v-for="m in project.metrics" :key="m.label">
              <div class="text-xl md:text-2xl font-bold text-[#0F1115] dark:text-white">{{ m.value }}</div>
              <div class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] mt-1">{{ m.label }}</div>
            </div>
          </div>
        </div>

        <div class="col-span-1 md:col-span-4 pt-8 md:pt-0 border-t md:border-t-0 md:border-l border-black/10 dark:border-white/10 md:pl-10 flex flex-col gap-6">
          <div>
            <h3 class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] mb-1.5">Role</h3>
            <p class="font-semibold text-sm text-[#0F1115] dark:text-white">{{ project.role || 'Full-Stack Developer' }}</p>
          </div>

          <div>
            <h3 class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] mb-1.5">Year</h3>
            <p class="font-semibold text-sm text-[#0F1115] dark:text-white">{{ project.year }}</p>
          </div>

          <div>
            <h3 class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] mb-2.5">Tech Stack</h3>
            <div class="flex flex-wrap gap-1.5">
              <span v-for="(tech, index) in project.techStack" :key="index" class="px-2.5 py-1 bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 font-label-caps text-xs text-[#0F1115] dark:text-white rounded-sm">
                {{ tech }}
              </span>
            </div>
          </div>

          <div class="pt-4 border-t border-black/10 dark:border-white/10">
            <h3 class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] mb-2">Live Production</h3>
            <a 
              v-if="project.link" 
              :href="project.link" 
              target="_blank" 
              class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-5 py-3 hover:bg-[#0055FF] transition-colors"
            >
              <span>Visit Live Website</span>
              <span class="material-symbols-outlined text-sm">open_in_new</span>
            </a>
            <span v-else class="text-xs font-label-caps text-[#76777B] italic">
              Private Corporate Deployment
            </span>
          </div>
        </div>
      </section>

      <!-- Key Features -->
      <section v-if="project.features && project.features.length > 0" class="mb-16 md:mb-20 border-t border-black/10 dark:border-white/10 pt-12">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div class="col-span-1 md:col-span-4">
            <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Architecture</span>
            <h2 class="text-xl md:text-2xl font-bold tracking-tight text-[#0F1115] dark:text-white">Key Features & Solutions</h2>
          </div>
          <div class="col-span-1 md:col-span-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div v-for="(feature, index) in project.features" :key="index" class="p-5 bg-[#FBF8FF] dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-start gap-3">
                <span class="text-[#0055FF] font-bold text-sm mt-0.5">✓</span>
                <span class="text-sm text-[#5D5E60] leading-relaxed">{{ feature }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Project Gallery -->
      <section v-if="project.images && project.images.length > 1" class="mb-16 md:mb-20 border-t border-black/10 dark:border-white/10 pt-12">
        <div class="mb-6">
          <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Visual Archive</span>
          <h2 class="text-xl md:text-2xl font-bold tracking-tight text-[#0F1115] dark:text-white">Interface Gallery</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="(img, index) in project.images.slice(1)" :key="index" class="relative w-full aspect-video bg-[#0F1115] overflow-hidden border border-black/10 dark:border-white/10">
            <img :src="img" :alt="project.title + ' view ' + (index + 2)" @error="(e) => e.target.src = '/screen.png'" class="object-cover w-full h-full hover:scale-105 transition-transform duration-500">
          </div>
        </div>
      </section>

      <!-- Next Project Navigation -->
      <section class="border-t border-black/10 dark:border-white/10 pt-12 flex justify-between items-center">
        <router-link to="/work" class="text-xs font-label-caps uppercase tracking-wider text-[#5D5E60] hover:text-[#0055FF] flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm">grid_view</span>
          <span>All Projects</span>
        </router-link>

        <router-link v-if="nextProject" :to="`/work/${nextProject.slug}`" class="text-xs font-label-caps uppercase tracking-wider font-semibold text-[#0F1115] dark:text-white hover:text-[#0055FF] flex items-center gap-1.5 group">
          <span>Next: {{ nextProject.title }}</span>
          <span class="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-1">arrow_forward</span>
        </router-link>
      </section>

    </div>
    
    <div v-else class="py-24 text-center">
      <h1 class="text-3xl font-bold text-[#0F1115] dark:text-white mb-4">Project Not Found</h1>
      <router-link to="/work" class="text-xs font-label-caps uppercase tracking-wider text-[#0055FF] underline">
        Return to Work Archive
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

const nextProject = computed(() => {
  if (!project.value) return null
  const currentIndex = projects.findIndex(p => p.slug === project.value.slug)
  const nextIndex = (currentIndex + 1) % projects.length
  return projects[nextIndex]
})
</script>
