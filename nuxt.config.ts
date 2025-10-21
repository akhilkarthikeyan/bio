export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2025-10-21',
  modules: [
    '@nuxt/ui'
  ],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Developer Portfolio - Laravel | MySQL | Vue',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Full-stack developer specializing in Laravel, MySQL, and Vue.js development' },
        { name: 'keywords', content: 'Laravel, MySQL, Vue.js, PHP, JavaScript, Full-stack Developer' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  nitro: {
    preset: 'vercel-edge'
  }
})