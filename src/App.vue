<script setup>
import TheHeader from '@/components/TheHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import JourneySection from '@/components/JourneySection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
</script>

<template>
  <div class="container app__header">
    <TheHeader />
  </div>

  <main>
    <HeroSection />
    <ProjectsSection />
    <AboutSection />
    <JourneySection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>

<style scoped>
/* The header stays above the hero photo */
.app__header {
  position: relative;
  z-index: 3;
  padding-top: 20px;
}
</style>
