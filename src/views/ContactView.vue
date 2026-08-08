<template>
  <div class="flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      <!-- Header Section -->
      <div class="col-span-1 md:col-span-12 mb-16 md:mb-24">
        <h1 class="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-primary mb-6">
          Let's collaborate.
        </h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          I'm currently open to technical collaborations, full-stack engineering roles, or architectural consulting for your next big project. Whether you're looking for a lead developer or a strategic partner to scale your infrastructure, let's build something exceptional together.
        </p>
      </div>
      <!-- Form Section -->
      <div class="col-span-1 md:col-span-7 pr-0 md:pr-12">
        <form @submit.prevent="sendMessage" class="flex flex-col gap-8">
          <div class="flex flex-col md:flex-row gap-8">
            <div class="w-full">
              <label class="sr-only" for="name">Name</label>
              <input v-model="formData.name" class="w-full input-line font-body-md text-body-md text-on-background placeholder:text-outline" id="name" name="name" placeholder="Name" required="" type="text">
            </div>
            <div class="w-full">
              <label class="sr-only" for="email">Email</label>
              <input v-model="formData.email" class="w-full input-line font-body-md text-body-md text-on-background placeholder:text-outline" id="email" name="email" placeholder="Email" required="" type="email">
            </div>
          </div>
          <div class="w-full">
            <label class="sr-only" for="subject">Subject</label>
            <input v-model="formData.subject" class="w-full input-line font-body-md text-body-md text-on-background placeholder:text-outline" id="subject" name="subject" placeholder="Subject" type="text">
          </div>
          <div class="w-full mb-4">
            <label class="sr-only" for="message">Message</label>
            <textarea v-model="formData.message" class="w-full input-line font-body-md text-body-md text-on-background placeholder:text-outline resize-none" id="message" name="message" placeholder="Message" required="" rows="4"></textarea>
          </div>
          <div>
            <button class="btn-primary font-body-md text-body-md px-10 py-4 w-full md:w-auto inline-flex items-center justify-center gap-2" type="submit">
              Send Message
              <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
            </button>
          </div>
        </form>
      </div>
      <!-- Contact Details Section -->
      <div class="col-span-1 md:col-span-4 md:col-start-9 mt-16 md:mt-0">
        <div class="mb-12">
          <h3 class="font-label-caps text-label-caps text-outline mb-4">Contact</h3>
          <a class="font-headline-md text-headline-md text-primary hover:text-secondary-container transition-colors duration-200 block mb-2" href="mailto:alabiabubakr2020@gmail.com">
            alabiabubakr2020@gmail.com
          </a>
          <a class="font-headline-md text-headline-md text-primary hover:text-secondary-container transition-colors duration-200 block" href="https://wa.me/2349013545717" target="_blank">
            WhatsApp: 09013545717
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const sendMessage = () => {
  const { name, email, subject, message } = formData.value
  
  const mailtoSubject = encodeURIComponent(subject || `New inquiry from ${name}`)
  const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
  
  window.location.href = `mailto:alabiabubakr2020@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`
}
</script>

<style scoped>
.input-line {
  border: none;
  border-bottom: 1px solid #E4E4E7;
  border-radius: 0;
  background-color: transparent;
  padding: 16px 0;
  transition: border-color 0.2s linear;
}
.input-line:focus {
  outline: none;
  box-shadow: none;
  border-bottom-color: #0055FF;
}
.btn-primary {
  background-color: #0F1115;
  color: #ffffff;
}
.btn-primary:hover {
  opacity: 0.8;
}
</style>
