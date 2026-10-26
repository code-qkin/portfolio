<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24">
    <!-- Hero Section -->
    <section class="mb-20 md:mb-28">
      <div class="max-w-4xl">
        <!-- Status Pill -->
        <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0F1115]/5 border border-black/10 dark:bg-white/5 dark:border-white/10 mb-8">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0055FF] opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0055FF]"></span>
          </span>
          <span class="font-label-caps text-xs tracking-wide uppercase font-semibold text-[#0F1115] dark:text-white">
            Available for Projects & Engineering Roles
          </span>
        </div>

        <h1 class="font-display-xl-mobile md:font-display-xl text-3xl md:text-6xl font-bold tracking-tight text-[#0F1115] dark:text-white leading-[1.1] mb-6">
          Architecting digital systems with performance, precision & scale.
        </h1>

        <p class="font-body-lg text-lg md:text-xl text-[#5D5E60] leading-relaxed max-w-3xl mb-8">
          I'm <span class="text-[#0F1115] dark:text-white font-semibold">Abubakr</span>, a Full-Stack Software Engineer building high-performance web applications with React, Next.js, Vue, Laravel, Firebase, and Supabase. Dedicated to clean architecture and intuitive user experiences.
        </p>

        <!-- CTA Action Buttons -->
        <div class="flex flex-wrap items-center gap-4">
          <router-link to="/work" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-7 py-4 hover:bg-[#0055FF] transition-all duration-200 shadow-sm group">
            <span>Explore Work</span>
            <span class="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-1">arrow_forward</span>
          </router-link>

          <router-link to="/contact" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold border border-black/20 dark:border-white/20 text-[#0F1115] dark:text-white px-7 py-4 hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-200">
            <span>Get In Touch</span>
          </router-link>

          <!-- Quick Copy Email Button -->
          <button @click="copyEmail" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider text-[#5D5E60] hover:text-[#0055FF] px-4 py-4 transition-colors duration-200 relative">
            <span class="material-symbols-outlined text-base">{{ copied ? 'check' : 'content_copy' }}</span>
            <span>{{ copied ? 'Email Copied!' : 'Copy Email' }}</span>
          </button>
        </div>
      </div>

      <!-- Quick Metrics Ribbon -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 pt-10 border-t border-black/10 dark:border-white/10">
        <div>
          <div class="text-3xl md:text-4xl font-bold tracking-tight text-[#0F1115] dark:text-white">5+</div>
          <div class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] mt-1">Shipped Production Systems</div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold tracking-tight text-[#0F1115] dark:text-white">&lt;50ms</div>
          <div class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] mt-1">Optimized UI Response Target</div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold tracking-tight text-[#0F1115] dark:text-white">100%</div>
          <div class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] mt-1">Full-Stack Type Safety & Modular Code</div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold tracking-tight text-[#0F1115] dark:text-white">24/7</div>
          <div class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] mt-1">Reliability & Scalable Infrastructure</div>
        </div>
      </div>
    </section>

    <!-- Bento Grid Showcase -->
    <section class="mb-24">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-black/10 dark:border-white/10">
        <div>
          <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Architecture & Highlights</span>
          <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">Featured Engineering Showcase</h2>
        </div>
        <router-link to="/work" class="text-xs font-label-caps uppercase tracking-wider text-[#0055FF] hover:underline flex items-center gap-1 mt-2 md:mt-0">
          <span>View All Projects</span>
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <!-- Bento 1: Flagship Project CampusGo (8 Cols) -->
        <div class="col-span-1 md:col-span-8 bg-[#0F1115] text-white p-6 md:p-8 flex flex-col justify-between group overflow-hidden relative border border-white/10">
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-4">
              <span class="font-label-caps text-xs uppercase tracking-wider text-[#0055FF] bg-[#0055FF]/10 px-2.5 py-1 border border-[#0055FF]/20">
                Flagship System · 2026
              </span>
              <a v-if="campusGoProject?.link" :href="campusGoProject.link" target="_blank" class="text-xs font-label-caps uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-1">
                <span>Live App</span>
                <span class="material-symbols-outlined text-sm">arrow_outward</span>
              </a>
            </div>
            <h3 class="text-2xl md:text-3xl font-bold tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
              CampusGo
            </h3>
            <p class="text-white/70 text-sm md:text-base max-w-xl mb-6">
              A university transit & logistics application built to streamline campus navigation, schedules, and live route mapping under high concurrent traffic.
            </p>
            <div class="flex flex-wrap gap-2 mb-6">
              <span v-for="t in ['React', 'Vue', 'Express', 'Tailwind CSS']" :key="t" class="text-xs font-label-caps px-2.5 py-1 bg-white/5 border border-white/10 text-white/80">
                {{ t }}
              </span>
            </div>
          </div>

          <div class="relative w-full aspect-[16/9] overflow-hidden bg-black/40 border border-white/5">
            <img src="/campusgo.png" @error="(e) => e.target.src = '/screen.png'" alt="CampusGo Transit Application" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
          </div>

          <div class="mt-6 flex items-center justify-between pt-4 border-t border-white/10 relative z-10">
            <span class="text-xs text-white/50 font-label-caps">Role: Full-Stack Developer</span>
            <router-link to="/work/campusgo" class="text-xs font-label-caps uppercase tracking-wider text-white hover:text-[#0055FF] flex items-center gap-1">
              <span>Read Case Study</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </router-link>
          </div>
        </div>

        <!-- Bento 2: Core Competencies Matrix (4 Cols) -->
        <div class="col-span-1 md:col-span-4 bg-[#F4F2FD] dark:bg-white/5 p-6 md:p-8 flex flex-col justify-between border border-black/10 dark:border-white/10">
          <div>
            <span class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] block mb-2">Technical Foundation</span>
            <h3 class="text-xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-6">Core Stack</h3>

            <div class="space-y-4">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider font-label-caps text-[#0F1115] dark:text-white block mb-1.5">Frontend</span>
                <div class="flex flex-wrap gap-1.5">
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Vue 3</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">React</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Next.js</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">TypeScript</span>
                </div>
              </div>

              <div>
                <span class="text-xs font-bold uppercase tracking-wider font-label-caps text-[#0F1115] dark:text-white block mb-1.5">Backend & APIs</span>
                <div class="flex flex-wrap gap-1.5">
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Laravel</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Node.js</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Express</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">REST APIs</span>
                </div>
              </div>

              <div>
                <span class="text-xs font-bold uppercase tracking-wider font-label-caps text-[#0F1115] dark:text-white block mb-1.5">Data & Cloud</span>
                <div class="flex flex-wrap gap-1.5">
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Supabase</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Firebase</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">PostgreSQL</span>
                  <span class="text-xs font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-sm">Vercel</span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-6 border-t border-black/10 dark:border-white/10 mt-6">
            <router-link to="/about" class="text-xs font-label-caps uppercase tracking-wider text-[#0055FF] hover:underline flex items-center gap-1">
              <span>View Full Capabilities</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </router-link>
          </div>
        </div>

        <!-- Bento 3: Architectural Philosophy (4 Cols) -->
        <div class="col-span-1 md:col-span-4 bg-[#F4F2FD] dark:bg-white/5 p-6 md:p-8 flex flex-col justify-between border border-black/10 dark:border-white/10">
          <div>
            <span class="font-label-caps text-xs uppercase tracking-wider text-[#76777B] block mb-2">Engineering Philosophy</span>
            <h3 class="text-xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-4">Clean Architecture First</h3>
            <p class="text-[#5D5E60] text-sm leading-relaxed mb-4">
              I believe great software starts with disciplined data flow and decoupled components. No superfluous bloat, just predictable state, fast APIs, and rock-solid reliability.
            </p>
            <ul class="space-y-2 text-xs font-label-caps text-[#0F1115] dark:text-white/90">
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></span>
                Strict Type Safety
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></span>
                Optimistic Client State
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></span>
                Defensive Error Boundaries
              </li>
            </ul>
          </div>

          <div class="pt-6 border-t border-black/10 dark:border-white/10 mt-6">
            <span class="text-xs font-label-caps text-[#76777B]">Abubakr / Full-Stack Engineer</span>
          </div>
        </div>

        <!-- Bento 4: FaroukTechWorld Commercial Portal (8 Cols) -->
        <div class="col-span-1 md:col-span-8 bg-[#0F1115] text-white p-6 md:p-8 flex flex-col justify-between group overflow-hidden relative border border-white/10">
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-4">
              <span class="font-label-caps text-xs uppercase tracking-wider text-green-400 bg-green-400/10 px-2.5 py-1 border border-green-400/20">
                Commercial Portal · Instant Quotes
              </span>
              <a href="https://farouktechworld.vercel.app/" target="_blank" class="text-xs font-label-caps uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-1">
                <span>Live Site</span>
                <span class="material-symbols-outlined text-sm">arrow_outward</span>
              </a>
            </div>
            <h3 class="text-2xl md:text-3xl font-bold tracking-tight mb-2 group-hover:text-green-400 transition-colors">
              FaroukTechWorld
            </h3>
            <p class="text-white/70 text-sm md:text-base max-w-xl mb-6">
              A high-conversion customer storefront featuring an instant iPhone repair quote calculator and streamlined WhatsApp customer lead routing.
            </p>
          </div>

          <div class="relative w-full aspect-[16/9] overflow-hidden bg-black/40 border border-white/5">
            <img src="/farouktechworld.png" @error="(e) => e.target.src = '/screen.png'" alt="FaroukTechWorld Portal" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
          </div>

          <div class="mt-6 flex items-center justify-between pt-4 border-t border-white/10 relative z-10">
            <span class="text-xs text-white/50 font-label-caps">Role: Frontend Architect</span>
            <router-link to="/work/farouktechworld" class="text-xs font-label-caps uppercase tracking-wider text-white hover:text-green-400 flex items-center gap-1">
              <span>Read Case Study</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Additional Selected Projects Grid -->
    <section class="mb-24">
      <div class="flex items-end justify-between mb-8 pb-4 border-b border-black/10 dark:border-white/10">
        <div>
          <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Portfolio</span>
          <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">More Selected Work</h2>
        </div>
        <router-link to="/work" class="text-xs font-label-caps uppercase tracking-wider text-[#0055FF] hover:underline flex items-center gap-1">
          <span>View All</span>
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="project in otherProjects" :key="project.slug" class="bg-[#FBF8FF] dark:bg-white/5 border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between group hover:border-[#0055FF] transition-all duration-300">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B]">{{ project.category }}</span>
              <span class="text-xs font-label-caps text-[#76777B]">{{ project.year }}</span>
            </div>
            <h3 class="text-xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-2 group-hover:text-[#0055FF] transition-colors">
              {{ project.title }}
            </h3>
            <p class="text-sm text-[#5D5E60] line-clamp-3 mb-4">
              {{ project.description }}
            </p>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-6">
              <span v-for="t in project.techStack.slice(0, 3)" :key="t" class="text-[11px] font-label-caps px-2 py-0.5 bg-black/5 dark:bg-white/10 text-[#0F1115] dark:text-white rounded-sm">
                {{ t }}
              </span>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-black/10 dark:border-white/10">
              <router-link :to="`/work/${project.slug}`" class="text-xs font-label-caps uppercase tracking-wider font-semibold text-[#0F1115] dark:text-white hover:text-[#0055FF] flex items-center gap-1">
                <span>Details</span>
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </router-link>
              <a v-if="project.link" :href="project.link" target="_blank" class="text-xs font-label-caps uppercase tracking-wider text-[#5D5E60] hover:text-[#0055FF] flex items-center gap-1">
                <span>Visit Live</span>
                <span class="material-symbols-outlined text-xs">arrow_outward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience & Milestones Timeline -->
    <section class="mb-24">
      <div class="mb-10 pb-4 border-b border-black/10 dark:border-white/10">
        <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Career & Track Record</span>
        <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">Engineering Experience</h2>
      </div>

      <div class="space-y-8">
        <div v-for="(exp, idx) in experienceData" :key="idx" class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pb-8 border-b border-black/5 dark:border-white/5">
          <div class="md:col-span-3">
            <span class="text-xs font-label-caps uppercase tracking-wider text-[#0055FF] font-semibold">{{ exp.period }}</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="text-lg font-bold text-[#0F1115] dark:text-white">{{ exp.role }}</h3>
            <span class="text-sm text-[#76777B]">{{ exp.organization }}</span>
          </div>
          <div class="md:col-span-5">
            <p class="text-sm text-[#5D5E60] leading-relaxed">{{ exp.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials / Endorsements -->
    <section class="mb-24">
      <div class="mb-10 pb-4 border-b border-black/10 dark:border-white/10">
        <span class="font-label-caps text-xs uppercase tracking-widest text-[#76777B] block mb-1">Client & Peer Feedback</span>
        <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-[#0F1115] dark:text-white">Endorsements</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="(item, i) in testimonialsData" :key="i" class="bg-[#F4F2FD] dark:bg-white/5 p-6 border border-black/5 dark:border-white/10 flex flex-col justify-between">
          <p class="text-sm text-[#5D5E60] italic leading-relaxed mb-6">
            "{{ item.quote }}"
          </p>
          <div class="pt-4 border-t border-black/10 dark:border-white/10">
            <div class="font-bold text-sm text-[#0F1115] dark:text-white">{{ item.author }}</div>
            <div class="text-xs text-[#76777B] font-label-caps">{{ item.title }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing Call To Action Banner -->
    <section class="bg-[#0F1115] text-white p-8 md:p-14 border border-white/10 relative overflow-hidden">
      <div class="max-w-2xl relative z-10">
        <span class="font-label-caps text-xs uppercase tracking-widest text-[#0055FF] block mb-2 font-semibold">Ready to scale?</span>
        <h2 class="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Let's build something exceptional together.
        </h2>
        <p class="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
          Whether you're developing a new product from scratch, refactoring an existing system, or seeking architectural guidance, I'm here to help.
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <router-link to="/contact" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0055FF] text-white px-8 py-4 hover:bg-blue-600 transition-all duration-200">
            <span>Start a Conversation</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </router-link>
          <a href="https://wa.me/2349013545717" target="_blank" class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold border border-white/20 text-white px-7 py-4 hover:bg-white/10 transition-all duration-200">
            <span>WhatsApp: 09013545717</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects, experienceData, testimonialsData } from '../data/projects'

const campusGoProject = computed(() => projects.find(p => p.slug === 'campusgo'))
const otherProjects = computed(() => projects.filter(p => p.slug !== 'campusgo' && p.slug !== 'farouktechworld'))

const copied = ref(false)

const copyEmail = () => {
  navigator.clipboard.writeText('alabiabubakr2020@gmail.com')
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2500)
}
</script>
