<script setup>
import { ref } from 'vue'
import IntroTerminal from '@/components/IntroTerminal.vue'
import TheHeader from '@/components/TheHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import MetroTrack from '@/components/MetroTrack.vue'
import AboutSection from '@/components/AboutSection.vue'
import JourneySection from '@/components/JourneySection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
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
    <div class="container app__intro">
      <HeroSection />
      <MetroTrack />
    </div>

    <AboutSection />
    <JourneySection />
    <ProjectsSection />
    <ContactSection />
  </main>
</template>

<style scoped>
.app__header {
  padding-top: 40px;
}

.app__intro {
  padding-bottom: 96px;
}
</style>
