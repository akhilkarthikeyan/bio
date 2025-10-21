<template>
  <section id="experience" class="py-20 px-6">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          My professional journey and key achievements
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <!-- Timeline -->
        <div class="relative">
          <!-- Timeline line -->
          <div class="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>

          <!-- Experience Items -->
          <div class="space-y-12">
            <!-- Experience 1 -->
            <div class="relative flex items-center">
              <div class="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              <div class="ml-16 md:ml-0 md:w-1/2 md:pr-8 md:text-right">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 card-hover">
                  <span class="text-sm text-blue-600 font-semibold">2022 - Present</span>
                  <h3 class="text-xl font-semibold mt-1 mb-2">Senior Full-Stack Developer</h3>
                  <p class="text-gray-600 dark:text-gray-400 mb-3">Tech Solutions Inc.</p>
                  <ul class="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Led development of enterprise web applications using Laravel and Vue.js</li>
                    <li>• Architected scalable database solutions with MySQL optimization</li>
                    <li>• Mentored junior developers and established coding standards</li>
                    <li>• Improved application performance by 40% through code optimization</li>
                  </ul>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
                    <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Experience 2 -->
            <div class="relative flex items-center md:flex-row-reverse">
              <div class="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-green-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              <div class="ml-16 md:ml-0 md:w-1/2 md:pl-8">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 card-hover">
                  <span class="text-sm text-green-600 font-semibold">2020 - 2022</span>
                  <h3 class="text-xl font-semibold mt-1 mb-2">Full-Stack Developer</h3>
                  <p class="text-gray-600 dark:text-gray-400 mb-3">WebCraft Agency</p>
                  <ul class="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Developed custom e-commerce solutions for clients</li>
                    <li>• Built RESTful APIs and integrated third-party services</li>
                    <li>• Collaborated with design team to implement responsive interfaces</li>
                    <li>• Managed deployment processes and server configurations</li>
                  </ul>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
                    <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
                    <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">AWS</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Experience 3 -->
            <div class="relative flex items-center">
              <div class="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-purple-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              <div class="ml-16 md:ml-0 md:w-1/2 md:pr-8 md:text-right">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 card-hover">
                  <span class="text-sm text-purple-600 font-semibold">2019 - 2020</span>
                  <h3 class="text-xl font-semibold mt-1 mb-2">Junior Web Developer</h3>
                  <p class="text-gray-600 dark:text-gray-400 mb-3">StartupXYZ</p>
                  <ul class="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Assisted in developing web applications using PHP and JavaScript</li>
                    <li>• Learned Laravel framework and modern development practices</li>
                    <li>• Contributed to database design and optimization</li>
                    <li>• Participated in code reviews and agile development processes</li>
                  </ul>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">PHP</span>
                    <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">JavaScript</span>
                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">MySQL</span>
                    <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Laravel</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Experience 4 -->
            <div class="relative flex items-center md:flex-row-reverse">
              <div class="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-orange-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              <div class="ml-16 md:ml-0 md:w-1/2 md:pl-8">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 card-hover">
                  <span class="text-sm text-orange-600 font-semibold">2018 - 2019</span>
                  <h3 class="text-xl font-semibold mt-1 mb-2">Frontend Developer Intern</h3>
                  <p class="text-gray-600 dark:text-gray-400 mb-3">Digital Marketing Co.</p>
                  <ul class="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Created responsive web interfaces using HTML, CSS, and JavaScript</li>
                    <li>• Learned Vue.js and modern frontend development tools</li>
                    <li>• Worked closely with designers to implement pixel-perfect designs</li>
                    <li>• Gained experience with version control and team collaboration</li>
                  </ul>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">HTML/CSS</span>
                    <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">JavaScript</span>
                    <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Vue.js</span>
                    <span class="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">Git</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Achievements -->
      <div class="mt-20">
        <h3 class="text-2xl font-semibold text-center mb-12">Key Achievements</h3>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:trophy" class="w-8 h-8 text-blue-600" />
            </div>
            <h4 class="text-lg font-semibold mb-2">Best Developer Award</h4>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Recognized for outstanding performance and code quality in 2023
            </p>
          </div>
          <div class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:academic-cap" class="w-8 h-8 text-green-600" />
            </div>
            <h4 class="text-lg font-semibold mb-2">Laravel Certified</h4>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Official Laravel certification for advanced web development
            </p>
          </div>
          <div class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:star" class="w-8 h-8 text-purple-600" />
            </div>
            <h4 class="text-lg font-semibold mb-2">Client Excellence</h4>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Maintained 100% client satisfaction rate across all projects
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>