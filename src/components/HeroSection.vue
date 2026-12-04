<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import HeroSignature from '@/components/HeroSignature.vue'
import WordRoll from '@/components/WordRoll.vue'
import TacticalLink from '@/components/TacticalLink.vue'

defineProps({
  // false while the intro is playing, so the animations wait for it
  ready: { type: Boolean, default: true },
})

const languageStore = useLanguageStore()
const hero = computed(() => languageStore.texts.hero)
</script>

<template>
  <section class="hero" :class="{ 'hero--ready': ready }" aria-labelledby="hero-title">
    <div class="hero__center">
      <p class="hero__hello hero__up">{{ hero.hello }}</p>

      <HeroSignature id="hero-title" :play="ready" />

      <p class="hero__build hero__up" style="--delay: 0.3s">
        <span class="hero__build-label">{{ hero.build }}</span>
        <WordRoll :words="hero.roles" :play="ready" />
      </p>

      <div class="hero__actions hero__up" style="--delay: 0.45s">
        <TacticalLink href="#projects" primary>{{ hero.ctaProjects }}</TacticalLink>
        <TacticalLink href="#contact">{{ hero.ctaContact }}</TacticalLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  place-items: center;
  /* Fills the first screen, without the header */
  min-height: max(640px, calc(100svh - 120px));
}

/* Name, rotating words and buttons, in the middle */
.hero__center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  width: min(1000px, 100%);
  text-align: center;
}

.hero__hello {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 15px;
  color: var(--color-muted);
}

.hero__build {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 10px;
  margin: 0;
  font-size: clamp(20px, 2.4vw, 30px);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.hero__build-label {
  color: var(--color-muted);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 8px;
}

/* Fade up when the hero is ready */
.hero__up {
  opacity: 0;
}

.hero--ready .hero__up {
  animation: up 0.7s var(--ease-out) var(--delay, 0s) both;
}

@keyframes up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Tablets and phones */
@media (max-width: 900px) {
  .hero {
    min-height: auto;
    padding: 96px 0 64px;
  }

  .hero__build {
    font-size: 18px;
  }
}
</style>
