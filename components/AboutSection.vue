<template>
  <section id="about" class="py-20 px-6 bg-white dark:bg-gray-800">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Passionate full-stack developer with expertise in modern web technologies
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div>
          <h3 class="text-2xl font-semibold mb-6">Building Digital Solutions</h3>
          <div class="space-y-4 text-gray-600 dark:text-gray-400">
            <p>
              I'm a dedicated full-stack developer with a passion for creating robust, 
              scalable web applications. My expertise lies in the powerful combination of 
              <strong class="text-red-500">Laravel</strong> for backend development, 
              <strong class="text-blue-500">MySQL</strong> for database management, and 
              <strong class="text-green-500">Vue.js</strong> for creating dynamic user interfaces.
            </p>
            <p>
              With years of experience in web development, I've successfully delivered 
              numerous projects ranging from e-commerce platforms to complex business 
              applications. I believe in writing clean, maintainable code and following 
              best practices to ensure optimal performance and user experience.
            </p>
            <p>
              When I'm not coding, I enjoy staying up-to-date with the latest web 
              technologies, contributing to open-source projects, and sharing knowledge 
              with the developer community.
            </p>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 mt-8">
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-600">5+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-green-600">50+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-purple-600">100%</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>

        <!-- Image/Illustration -->
        <div class="relative">
          <div class="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div class="text-center">
              <Icon name="heroicons:code-bracket" class="w-24 h-24 text-blue-600 mx-auto mb-4" />
              <h4 class="text-xl font-semibold mb-2">Clean Code Advocate</h4>
              <p class="text-gray-600 dark:text-gray-400">
                Writing maintainable, scalable solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>