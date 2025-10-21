<template>
  <section id="skills" class="py-20 px-6">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Technologies and tools I use to bring ideas to life
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <!-- Backend -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 card-hover">
          <div class="text-center mb-6">
            <div class="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:server" class="w-8 h-8 text-red-600" />
            </div>
            <h3 class="text-xl font-semibold">Backend Development</h3>
          </div>
          <div class="space-y-4">
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">Laravel</span>
                <span class="text-sm text-gray-500">95%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-red-600 h-2 rounded-full" style="width: 95%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">PHP</span>
                <span class="text-sm text-gray-500">90%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-red-600 h-2 rounded-full" style="width: 90%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">RESTful APIs</span>
                <span class="text-sm text-gray-500">85%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-red-600 h-2 rounded-full" style="width: 85%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Database -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 card-hover">
          <div class="text-center mb-6">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:circle-stack" class="w-8 h-8 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold">Database</h3>
          </div>
          <div class="space-y-4">
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">MySQL</span>
                <span class="text-sm text-gray-500">90%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: 90%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">Database Design</span>
                <span class="text-sm text-gray-500">85%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: 85%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">Query Optimization</span>
                <span class="text-sm text-gray-500">80%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: 80%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Frontend -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 card-hover">
          <div class="text-center mb-6">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:computer-desktop" class="w-8 h-8 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold">Frontend Development</h3>
          </div>
          <div class="space-y-4">
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">Vue.js</span>
                <span class="text-sm text-gray-500">90%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-green-600 h-2 rounded-full" style="width: 90%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">JavaScript</span>
                <span class="text-sm text-gray-500">85%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-green-600 h-2 rounded-full" style="width: 85%"></div>
              </div>
            </div>
            <div class="skill-item">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium">Tailwind CSS</span>
                <span class="text-sm text-gray-500">80%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-green-600 h-2 rounded-full" style="width: 80%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Skills -->
      <div class="mt-16">
        <h3 class="text-2xl font-semibold text-center mb-8">Additional Technologies</h3>
        <div class="flex flex-wrap justify-center gap-3">
          <span class="skill-badge">Git & GitHub</span>
          <span class="skill-badge">Docker</span>
          <span class="skill-badge">Composer</span>
          <span class="skill-badge">NPM/Yarn</span>
          <span class="skill-badge">Webpack</span>
          <span class="skill-badge">Vite</span>
          <span class="skill-badge">Postman</span>
          <span class="skill-badge">PHPUnit</span>
          <span class="skill-badge">Jest</span>
          <span class="skill-badge">Redis</span>
          <span class="skill-badge">Elasticsearch</span>
          <span class="skill-badge">AWS</span>
        </div>
      </div>
    </div>
  </section>
</template>