<template>
  <section class="pt-32 pb-20 px-6">
    <div class="container mx-auto text-center">
      <!-- Profile Image -->
      <div class="mb-8">
        <div class="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
          <div class="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
            <span class="text-6xl">👨‍💻</span>
          </div>
        </div>
      </div>

      <!-- Main Heading -->
      <h1 class="text-4xl md:text-6xl font-bold mb-6">
        Hi, I'm a 
        <span class="gradient-text">Full-Stack</span>
        <br>
        Developer
      </h1>

      <!-- Subtitle -->
      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
        Passionate about building robust web applications with 
        <span class="text-red-500 font-semibold">Laravel</span>, 
        <span class="text-blue-500 font-semibold">MySQL</span>, and 
        <span class="text-green-500 font-semibold">Vue.js</span>
      </p>

      <!-- Tech Stack Icons -->
      <div class="flex justify-center items-center space-x-8 mb-12">
        <div class="tech-icon">
          <div class="w-16 h-16 rounded-lg bg-red-100 dark:bg-red-900 flex items-center justify-center">
            <span class="text-2xl font-bold text-red-600">L</span>
          </div>
          <span class="text-sm text-gray-600 dark:text-gray-400 mt-2">Laravel</span>
        </div>
        <div class="tech-icon">
          <div class="w-16 h-16 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <span class="text-2xl font-bold text-blue-600">M</span>
          </div>
          <span class="text-sm text-gray-600 dark:text-gray-400 mt-2">MySQL</span>
        </div>
        <div class="tech-icon">
          <div class="w-16 h-16 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
            <span class="text-2xl font-bold text-green-600">V</span>
          </div>
          <span class="text-sm text-gray-600 dark:text-gray-400 mt-2">Vue.js</span>
        </div>
      </div>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button 
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 font-medium"
          @click="scrollToSection('#projects')"
        >
          View My Work
        </button>
        <button 
          class="border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-8 py-3 rounded-lg transition-colors duration-200 font-medium"
          @click="scrollToSection('#contact')"
        >
          Get In Touch
        </button>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <span class="text-2xl text-gray-400">⬇</span>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollToSection = (selector) => {
  const element = document.querySelector(selector)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.tech-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>