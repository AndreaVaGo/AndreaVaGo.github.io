<script setup>
import { ref } from 'vue'
import IntroTerminal from '@/components/IntroTerminal.vue'
import TheHeader from '@/components/TheHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import JourneySection from '@/components/JourneySection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'

// The intro plays once per visit, and never for people who prefer less motion
function shouldPlayIntro() {
  try {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    return !reducedMotion && !sessionStorage.getItem('intro-seen')
  } catch {
    return false
  }
}

const showIntro = ref(shouldPlayIntro())

function onIntroDone() {
  showIntro.value = false
  try {
    sessionStorage.setItem('intro-seen', 'yes')
  } catch {
    // Private mode can block sessionStorage: the intro just plays again
  }
}
</script>

<template>
  <IntroTerminal v-if="showIntro" @done="onIntroDone" />

  <div class="container app__header">
    <TheHeader />
  </div>

  <main>
    <HeroSection :ready="!showIntro" />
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
