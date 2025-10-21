<template>
  <section id="projects" class="py-20 px-6 bg-white dark:bg-gray-800">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A showcase of my recent work and personal projects
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Project 1: E-commerce Platform -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center">
            <Icon name="heroicons:shopping-cart" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">E-commerce Platform</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Full-featured online store with Laravel backend, MySQL database, and Vue.js frontend. 
              Includes payment integration, inventory management, and admin dashboard.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
              <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Stripe</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Live Demo
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Project 2: Task Management App -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
            <Icon name="heroicons:clipboard-document-list" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">Task Management System</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Collaborative project management tool with real-time updates, team collaboration 
              features, and comprehensive reporting dashboard.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
              <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">WebSockets</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Live Demo
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Project 3: CRM System -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
            <Icon name="heroicons:users" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">Customer CRM</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Complete customer relationship management system with lead tracking, 
              sales pipeline, and automated email marketing capabilities.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
              <span class="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded">Redis</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Live Demo
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Project 4: Blog Platform -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center">
            <Icon name="heroicons:document-text" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">Blog Platform</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Modern blogging platform with rich text editor, comment system, 
              SEO optimization, and social media integration.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
              <span class="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">TinyMCE</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Live Demo
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Project 5: API Service -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <Icon name="heroicons:cloud" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">RESTful API Service</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Scalable API service with authentication, rate limiting, comprehensive 
              documentation, and third-party integrations.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">Swagger</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">JWT</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Docs
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Project 6: Analytics Dashboard -->
        <div class="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg card-hover">
          <div class="h-48 bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center">
            <Icon name="heroicons:chart-bar" class="w-16 h-16 text-white" />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">Analytics Dashboard</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Business intelligence dashboard with real-time data visualization, 
              custom reports, and export functionality.
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
              <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
              <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
              <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Chart.js</span>
            </div>
            <div class="flex space-x-4">
              <button class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:eye" class="w-4 h-4 mr-2" />
                Live Demo
              </button>
              <button class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-3 py-1.5 rounded text-sm transition-colors duration-200 flex items-center">
                <Icon name="heroicons:code-bracket" class="w-4 h-4 mr-2" />
                Code
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-16">
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Interested in working together or want to see more projects?
        </p>
        <button 
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 font-medium"
          @click="scrollToSection('#contact')"
        >
          Let's Discuss Your Project
        </button>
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