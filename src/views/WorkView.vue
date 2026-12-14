<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24">
    <!-- Header -->
    <div class="mb-12 md:mb-16">
      <div class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-widest text-[#76777B] mb-3">
        <span>Selected Works</span>
        <span>·</span>
        <span>{{ filteredProjects.length }} Projects</span>
      </div>
      <h1 class="font-display-xl-mobile md:font-display-xl text-3xl md:text-5xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-4">
        Engineering Archive & Case Studies
      </h1>
      <p class="font-body-lg text-[#5D5E60] max-w-2xl text-base md:text-lg">
        A curated collection of full-stack web applications, real-time logistics systems, and commercial digital products built with modern engineering standards.
      </p>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap gap-2 mt-8 pt-6 border-t border-black/10 dark:border-white/10">
        <button 
          v-for="tab in filterTabs" 
          :key="tab"
          @click="activeTab = tab"
          :class="[
            'px-4 py-2 text-xs font-label-caps uppercase tracking-wider transition-all duration-200 border',
            activeTab === tab 
              ? 'bg-[#0F1115] text-white border-[#0F1115] dark:bg-white dark:text-black dark:border-white shadow-sm' 
              : 'bg-transparent text-[#5D5E60] border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'
          ]"
        >
          {{ tab }}
        </button>
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div 
        v-for="project in filteredProjects" 
        :key="project.slug"
        class="bg-[#FBF8FF] dark:bg-white/5 border border-black/10 dark:border-white/10 overflow-hidden group flex flex-col justify-between hover:border-[#0055FF] transition-all duration-300"
      >
        <!-- Media / Banner Preview -->
        <div class="relative w-full aspect-[16/10] bg-[#0F1115] overflow-hidden">
          <img 
            v-if="project.images && project.images[0] && project.images[0] !== '/screen.png'" 
            :src="project.images[0]" 
            :alt="project.title" 
            @error="(e) => e.target.src = '/screen.png'" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
          />
          <div v-else class="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F1115] to-[#1A1C20]">
            <span class="text-xs font-label-caps text-[#0055FF] uppercase tracking-widest mb-2">{{ project.category }}</span>
            <h3 class="text-3xl md:text-4xl font-black text-white/20 tracking-tighter uppercase group-hover:text-white/40 transition-colors">
              {{ project.title }}
            </h3>
            <span class="text-xs text-white/50 font-label-caps mt-3">{{ project.techStack.slice(0, 3).join(' · ') }}</span>
          </div>

          <!-- Badges Overlay -->
          <div class="absolute top-4 left-4 flex gap-2">
            <span class="bg-[#0F1115]/80 backdrop-blur-md text-white text-[11px] font-label-caps px-2.5 py-1 border border-white/10">
              {{ project.year }}
            </span>
            <span class="bg-[#0055FF]/90 backdrop-blur-md text-white text-[11px] font-label-caps px-2.5 py-1">
              {{ project.role }}
            </span>
          </div>
        </div>

        <!-- Content Body -->
        <div class="p-6 md:p-8 flex flex-col justify-between flex-grow">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B]">{{ project.category }}</span>
              <span v-if="project.tagline" class="text-xs font-label-caps text-[#0055FF] hidden sm:inline">{{ project.tagline }}</span>
            </div>

            <h2 class="text-2xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-3 group-hover:text-[#0055FF] transition-colors">
              {{ project.title }}
            </h2>

            <p class="text-sm text-[#5D5E60] leading-relaxed mb-6">
              {{ project.description }}
            </p>

            <!-- Key Feature Highlights -->
            <ul class="space-y-1.5 mb-6 text-xs text-[#5D5E60] font-body-md">
              <li v-for="(feat, fIdx) in project.features.slice(0, 2)" :key="fIdx" class="flex items-start gap-2">
                <span class="text-[#0055FF] font-bold">✓</span>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <!-- Footer Actions & Tech Pills -->
          <div class="pt-6 border-t border-black/10 dark:border-white/10">
            <div class="flex flex-wrap gap-1.5 mb-6">
              <span 
                v-for="tech in project.techStack" 
                :key="tech"
                class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 text-[#0F1115] dark:text-white rounded-sm"
              >
                {{ tech }}
              </span>
            </div>

            <div class="flex items-center justify-between">
              <router-link 
                :to="`/work/${project.slug}`" 
                class="inline-flex items-center gap-1.5 text-xs font-label-caps uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-4 py-2.5 hover:bg-[#0055FF] transition-colors"
              >
                <span>Read Case Study</span>
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </router-link>

              <a 
                v-if="project.link" 
                :href="project.link" 
                target="_blank" 
                class="inline-flex items-center gap-1.5 text-xs font-label-caps uppercase tracking-wider font-semibold text-[#5D5E60] hover:text-[#0055FF] transition-colors"
              >
                <span>Launch App</span>
                <span class="material-symbols-outlined text-sm">arrow_outward</span>
              </a>
              <span v-else class="text-xs font-label-caps text-[#76777B]">
                Private Architecture
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects } from '../data/projects'

const filterTabs = ['All', 'Full-Stack', 'Commercial', 'Web3 / AI']
const activeTab = ref('All')

const filteredProjects = computed(() => {
  if (activeTab.value === 'All') return projects
  if (activeTab.value === 'Full-Stack') {
    return projects.filter(p => p.category.includes('Full-Stack') || p.category.includes('E-Commerce'))
  }
  if (activeTab.value === 'Commercial') {
    return projects.filter(p => p.category.includes('Commercial') || p.category.includes('Community') || p.category.includes('Discovery'))
  }
  if (activeTab.value === 'Web3 / AI') {
    return projects.filter(p => p.category.includes('Web3') || p.category.includes('FinTech') || p.category.includes('AI'))
  }
  return projects
})
</script>
