<template>
  <footer class="bg-gray-900 text-white py-12">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="md:col-span-2">
          <h3 class="text-xl font-bold mb-4 gradient-text">
            &lt;Developer/&gt;
          </h3>
          <p class="text-gray-400 mb-6 max-w-md">
            Full-stack developer specializing in Laravel, MySQL, and Vue.js. 
            Building robust, scalable web applications that drive business success.
          </p>
          <div class="flex space-x-4">
            <a 
              href="#" 
              class="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <span class="text-xs font-bold">GH</span>
            </a>
            <a 
              href="#" 
              class="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <span class="text-xs font-bold">LI</span>
            </a>
            <a 
              href="#" 
              class="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <span class="text-xs font-bold">TW</span>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-2 text-gray-400">
            <li><a href="#about" class="hover:text-white transition-colors">About</a></li>
            <li><a href="#skills" class="hover:text-white transition-colors">Skills</a></li>
            <li><a href="#projects" class="hover:text-white transition-colors">Projects</a></li>
            <li><a href="#experience" class="hover:text-white transition-colors">Experience</a></li>
            <li><a href="#contact" class="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h4 class="font-semibold mb-4">Services</h4>
          <ul class="space-y-2 text-gray-400">
            <li>Web Development</li>
            <li>API Development</li>
            <li>Database Design</li>
            <li>Frontend Development</li>
            <li>Consulting</li>
          </ul>
        </div>
      </div>

      <!-- Bottom Section -->
      <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-400 text-sm">
          © {{ currentYear }} Developer Portfolio. All rights reserved.
        </p>
        <div class="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-400">
          <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>