<template>
  <div>
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- About Section -->
    <AboutSection />
    
    <!-- Skills Section -->
    <SkillsSection />
    
    <!-- Projects Section -->
    <ProjectsSection />
    
    <!-- Experience Section -->
    <ExperienceSection />
    
    <!-- Contact Section -->
    <ContactSection />
  </div>
</template>

<script setup>
// Meta tags for SEO
useSeoMeta({
  title: 'Full-Stack Developer | Laravel, MySQL, Vue.js',
  ogTitle: 'Full-Stack Developer Portfolio',
  description: 'Experienced full-stack developer specializing in Laravel backend development, MySQL database design, and Vue.js frontend applications.',
  ogDescription: 'Experienced full-stack developer specializing in Laravel backend development, MySQL database design, and Vue.js frontend applications.',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image',
})
</script>