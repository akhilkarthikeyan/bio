<template>
  <section id="contact" class="py-20 px-6 bg-white dark:bg-gray-800">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Ready to bring your ideas to life? Let's discuss your next project
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <!-- Contact Info -->
        <div>
          <h3 class="text-2xl font-semibold mb-8">Let's Connect</h3>
          <div class="space-y-6">
            <!-- Email -->
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Icon name="heroicons:envelope" class="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 class="font-semibold">Email</h4>
                <p class="text-gray-600 dark:text-gray-400">your.email@example.com</p>
              </div>
            </div>

            <!-- Phone -->
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Icon name="heroicons:phone" class="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h4 class="font-semibold">Phone</h4>
                <p class="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>

            <!-- Location -->
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Icon name="heroicons:map-pin" class="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h4 class="font-semibold">Location</h4>
                <p class="text-gray-600 dark:text-gray-400">Your City, Country</p>
              </div>
            </div>
          </div>

          <!-- Social Links -->
          <div class="mt-12">
            <h4 class="font-semibold mb-6">Follow Me</h4>
            <div class="flex space-x-4">
              <a 
                href="#" 
                class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
              >
                <Icon name="heroicons:globe-alt" class="w-5 h-5" />
              </a>
              <a 
                href="#" 
                class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
              >
                <span class="text-sm font-bold">GH</span>
              </a>
              <a 
                href="#" 
                class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
              >
                <span class="text-sm font-bold">LI</span>
              </a>
              <a 
                href="#" 
                class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
              >
                <span class="text-sm font-bold">TW</span>
              </a>
            </div>
          </div>

          <!-- Availability -->
          <div class="mt-12 p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
            <div class="flex items-center space-x-3">
              <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span class="text-green-700 dark:text-green-400 font-semibold">Available for new projects</span>
            </div>
            <p class="text-green-600 dark:text-green-400 text-sm mt-2">
              I'm currently accepting new freelance projects and full-time opportunities.
            </p>
          </div>
        </div>

        <!-- Contact Form -->
        <div>
          <form @submit.prevent="submitForm" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium mb-2">Name</label>
              <input 
                id="name"
                v-model="form.name"
                type="text" 
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="Your full name"
              >
            </div>

            <div>
              <label for="email" class="block text-sm font-medium mb-2">Email</label>
              <input 
                id="email"
                v-model="form.email"
                type="email" 
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="your.email@example.com"
              >
            </div>

            <div>
              <label for="subject" class="block text-sm font-medium mb-2">Subject</label>
              <input 
                id="subject"
                v-model="form.subject"
                type="text" 
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="Project discussion"
              >
            </div>

            <div>
              <label for="message" class="block text-sm font-medium mb-2">Message</label>
              <textarea 
                id="message"
                v-model="form.message"
                rows="6" 
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button 
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-lg transition-colors duration-200 font-medium flex items-center justify-center"
            >
              <Icon name="heroicons:paper-airplane" class="w-5 h-5 mr-2" />
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>

          <!-- Success Message -->
          <div 
            v-if="showSuccess" 
            class="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
          >
            <div class="flex items-center">
              <Icon name="heroicons:check-circle" class="w-5 h-5 text-green-600 mr-2" />
              <span class="text-green-700 dark:text-green-400 font-medium">Message sent successfully!</span>
            </div>
            <p class="text-green-600 dark:text-green-400 text-sm mt-1">
              Thank you for reaching out. I'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)

const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Here you would typically send the form data to your backend
    // For now, we'll simulate a successful submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Reset form and show success message
    form.value = {
      name: '',
      email: '',
      subject: '',
      message: ''
    }
    showSuccess.value = true
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
    
  } catch (error) {
    console.error('Form submission error:', error)
    // Handle error (show error message to user)
  } finally {
    isSubmitting.value = false
  }
}
</script>