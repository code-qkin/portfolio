<template>
  <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24 w-full">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
      <!-- Header Section -->
      <div class="col-span-1 md:col-span-12 mb-4 md:mb-8">
        <div class="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-widest text-[#76777B] mb-3">
          <span>Inquiries</span>
          <span>·</span>
          <span>Available Now</span>
        </div>
        <h1 class="font-display-xl-mobile md:font-display-xl text-3xl md:text-5xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-4">
          Let's build something extraordinary.
        </h1>
        <p class="font-body-lg text-base md:text-lg text-[#5D5E60] max-w-2xl leading-relaxed">
          Have an ambitious project, need frontend or backend architectural consulting, or want to bring a full-stack engineer onto your team? Fill out the details below or reach out directly.
        </p>
      </div>

      <!-- Form Section -->
      <div class="col-span-1 md:col-span-7">
        <form @submit.prevent="handleSubmit" class="space-y-8 bg-[#FBF8FF] dark:bg-white/5 border border-black/10 dark:border-white/10 p-6 md:p-10">
          <!-- Project Type Selector -->
          <div>
            <label class="block text-xs font-label-caps uppercase tracking-wider text-[#76777B] mb-3">
              What kind of project is this?
            </label>
            <div class="flex flex-wrap gap-2">
              <button 
                type="button" 
                v-for="t in projectTypes" 
                :key="t" 
                @click="formData.projectType = t"
                :class="[
                  'px-3.5 py-2 text-xs font-label-caps uppercase tracking-wider border transition-all duration-200',
                  formData.projectType === t 
                    ? 'bg-[#0F1115] text-white border-[#0F1115] dark:bg-white dark:text-black dark:border-white' 
                    : 'bg-black/5 dark:bg-white/5 text-[#5D5E60] border-transparent hover:border-black/20 dark:hover:border-white/20'
                ]"
              >
                {{ t }}
              </button>
            </div>
          </div>

          <!-- Name and Email -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-label-caps uppercase tracking-wider text-[#76777B] mb-2" for="name">Your Name</label>
              <input 
                v-model="formData.name" 
                class="w-full bg-white dark:bg-black/40 border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#0F1115] dark:text-white focus:outline-none focus:border-[#0055FF] transition-colors" 
                id="name" 
                placeholder="e.g. Alex Smith" 
                required 
                type="text"
              >
            </div>
            <div>
              <label class="block text-xs font-label-caps uppercase tracking-wider text-[#76777B] mb-2" for="email">Your Email</label>
              <input 
                v-model="formData.email" 
                class="w-full bg-white dark:bg-black/40 border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#0F1115] dark:text-white focus:outline-none focus:border-[#0055FF] transition-colors" 
                id="email" 
                placeholder="alex@example.com" 
                required 
                type="email"
              >
            </div>
          </div>

          <!-- Subject -->
          <div>
            <label class="block text-xs font-label-caps uppercase tracking-wider text-[#76777B] mb-2" for="subject">Subject / Timeline</label>
            <input 
              v-model="formData.subject" 
              class="w-full bg-white dark:bg-black/40 border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#0F1115] dark:text-white focus:outline-none focus:border-[#0055FF] transition-colors" 
              id="subject" 
              placeholder="e.g. New Web App Development / Q1 Launch" 
              type="text"
            >
          </div>

          <!-- Message -->
          <div>
            <label class="block text-xs font-label-caps uppercase tracking-wider text-[#76777B] mb-2" for="message">Project Overview & Requirements</label>
            <textarea 
              v-model="formData.message" 
              class="w-full bg-white dark:bg-black/40 border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#0F1115] dark:text-white focus:outline-none focus:border-[#0055FF] transition-colors resize-none" 
              id="message" 
              placeholder="Tell me about your project, goals, key tech stack preferences, and timeline..." 
              required 
              rows="5"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <button 
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-label-caps text-xs uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-8 py-4 hover:bg-[#0055FF] transition-all duration-200 shadow-sm cursor-pointer" 
              type="submit"
            >
              <span>Send Inquiry</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
            <span class="text-xs text-[#76777B] font-body-md">Pre-populates an email draft ready to send.</span>
          </div>
        </form>

        <!-- Success Modal / Overlay -->
        <div v-if="submitted" class="mt-6 p-6 bg-green-500/10 border border-green-500/30 text-[#0F1115] dark:text-white">
          <div class="flex items-center gap-2 mb-2 font-bold text-green-700 dark:text-green-400">
            <span class="material-symbols-outlined text-base">check_circle</span>
            <span>Draft Ready!</span>
          </div>
          <p class="text-xs text-[#5D5E60] mb-4">
            Your email client should have opened with your inquiry formatted. You can also forward it directly on WhatsApp:
          </p>
          <div class="flex flex-wrap gap-3">
            <button @click="sendViaWhatsApp" class="text-xs font-label-caps uppercase tracking-wider font-semibold bg-[#0F1115] text-white px-4 py-2 hover:bg-[#0055FF] transition-colors">
              Send via WhatsApp &rarr;
            </button>
            <button @click="submitted = false" class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] hover:underline px-2 py-2">
              Dismiss
            </button>
          </div>
        </div>
      </div>

      <!-- Direct Contact Details Sidebar -->
      <div class="col-span-1 md:col-span-5 flex flex-col justify-between">
        <div class="space-y-8 bg-[#F4F2FD] dark:bg-white/5 border border-black/10 dark:border-white/10 p-6 md:p-8">
          <div>
            <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] block mb-2 font-semibold">Direct Communication</span>
            <h3 class="text-xl font-bold tracking-tight text-[#0F1115] dark:text-white mb-6">Contact Channels</h3>
          </div>

          <!-- Email Item -->
          <div class="pb-6 border-b border-black/10 dark:border-white/10">
            <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] block mb-1">Email Address</span>
            <a class="text-base font-semibold text-[#0F1115] dark:text-white hover:text-[#0055FF] transition-colors block break-all mb-2" href="mailto:alabiabubakr2020@gmail.com">
              alabiabubakr2020@gmail.com
            </a>
            <button @click="copyEmail" class="text-xs font-label-caps text-[#0055FF] hover:underline flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">{{ copied ? 'check' : 'content_copy' }}</span>
              <span>{{ copied ? 'Copied to clipboard!' : 'Copy to clipboard' }}</span>
            </button>
          </div>

          <!-- WhatsApp Item -->
          <div class="pb-6 border-b border-black/10 dark:border-white/10">
            <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] block mb-1">WhatsApp Fast Response</span>
            <a class="text-base font-semibold text-[#0F1115] dark:text-white hover:text-[#0055FF] transition-colors block mb-2" href="https://wa.me/2349013545717" target="_blank" rel="noopener noreferrer">
              +234 901 354 5717
            </a>
            <a href="https://wa.me/2349013545717" target="_blank" rel="noopener noreferrer" class="text-xs font-label-caps text-[#0055FF] hover:underline flex items-center gap-1">
              <span>Open WhatsApp Chat</span>
              <span class="material-symbols-outlined text-xs">arrow_outward</span>
            </a>
          </div>

          <!-- GitHub Item -->
          <div>
            <span class="text-xs font-label-caps uppercase tracking-wider text-[#76777B] block mb-1">Source Code & Repositories</span>
            <a class="text-base font-semibold text-[#0F1115] dark:text-white hover:text-[#0055FF] transition-colors block mb-2" href="https://github.com/code-qkin" target="_blank" rel="noopener noreferrer">
              github.com/code-qkin
            </a>
            <a href="https://github.com/code-qkin" target="_blank" rel="noopener noreferrer" class="text-xs font-label-caps text-[#0055FF] hover:underline flex items-center gap-1">
              <span>Explore GitHub</span>
              <span class="material-symbols-outlined text-xs">arrow_outward</span>
            </a>
          </div>
        </div>

        <!-- Quick Response Guarantee -->
        <div class="mt-6 p-6 border border-black/10 dark:border-white/10 bg-[#0F1115] text-white">
          <div class="flex items-center gap-2 mb-1">
            <span class="w-2 h-2 rounded-full bg-green-400"></span>
            <span class="text-xs font-label-caps uppercase tracking-wider font-semibold text-green-400">Rapid Response</span>
          </div>
          <p class="text-xs text-white/70 leading-relaxed">
            I typically respond to inquiries within 12–24 business hours. For urgent project discussions, WhatsApp is the fastest channel.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const projectTypes = [
  'Full-Stack Web App',
  'Frontend Architecture',
  'Backend & APIs',
  'Consultation / Code Review'
]

const formData = ref({
  projectType: 'Full-Stack Web App',
  name: '',
  email: '',
  subject: '',
  message: ''
})

const copied = ref(false)
const submitted = ref(false)

const copyEmail = () => {
  navigator.clipboard.writeText('alabiabubakr2020@gmail.com')
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2500)
}

const handleSubmit = () => {
  const { name, email, projectType, subject, message } = formData.value
  
  const mailSubject = encodeURIComponent(subject || `[${projectType}] Project Inquiry from ${name}`)
  const mailBody = encodeURIComponent(
    `Project Type: ${projectType}\n` +
    `Client Name: ${name}\n` +
    `Client Email: ${email}\n\n` +
    `Project Overview:\n${message}\n\n` +
    `Sent from Abubakr Portfolio`
  )
  
  submitted.value = true
  window.location.href = `mailto:alabiabubakr2020@gmail.com?subject=${mailSubject}&body=${mailBody}`
}

const sendViaWhatsApp = () => {
  const { name, projectType, message } = formData.value
  const text = encodeURIComponent(
    `Hi Abubakr, I'm ${name || 'a client'}. I'm reaching out regarding a ${projectType} project:\n\n${message || 'Looking to discuss collaboration.'}`
  )
  window.open(`https://wa.me/2349013545717?text=${text}`, '_blank')
}
</script>
