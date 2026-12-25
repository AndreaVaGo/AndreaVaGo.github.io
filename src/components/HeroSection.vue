<script setup>
import { computed } from 'vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useLanguageStore } from '@/stores/language'
import ActivityBadge from '@/components/ActivityBadge.vue'
import HeroPortrait from '@/components/HeroPortrait.vue'
import TacticalLink from '@/components/TacticalLink.vue'

defineProps({
  // false while the intro is playing, so the animations wait for it
  ready: { type: Boolean, default: true },
})

const languageStore = useLanguageStore()
const hero = computed(() => languageStore.texts.hero)

const { scene, stage, progress } = useScrollProgress()

// My name in three lines
const name = ['Andrea', 'Vallina', 'González']
</script>

<template>
  <section ref="scene" class="hero" :class="{ 'hero--ready': ready }" aria-labelledby="hero-title">
    <div ref="stage" class="hero__stage">
      <div class="hero__photo">
        <HeroPortrait :alt="hero.photoAlt" :play="ready" :progress="progress" />
      </div>

      <div class="container hero__text">
        <h1 id="hero-title" class="hero__name hero__up">
          <template v-for="word in name" :key="word">
            <span class="hero__word">{{ word }}</span
            >{{ ' ' }}
          </template>
        </h1>

        <p class="hero__lead hero__up" style="--delay: 0.15s">{{ hero.lead }}</p>

        <div class="hero__actions hero__up" style="--delay: 0.3s">
          <TacticalLink href="#projects" primary>{{ hero.ctaProjects }}</TacticalLink>
          <ActivityBadge :label="languageStore.texts.nav.status" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The scene is taller than the screen: the extra space is the time to fall */
.hero {
  --stage-height: max(500px, calc(100svh - 76px));
  height: calc(var(--stage-height) + 110svh);
  /* Cuts the photo at the sides, but lets it go up behind the header */
  overflow-x: clip;
  font-family: var(--font-display);
}

/* The stage fills the first screen (without the header) and stays still while we scroll */
.hero__stage {
  position: sticky;
  top: 0;
  display: flex;
  align-items: flex-end;
  height: var(--stage-height);
}

/* The photo sits on the right, behind the text */
.hero__photo {
  position: absolute;
  right: max(-4vw, calc(50vw - 850px));
  bottom: -40px;
  width: min(64vw, 100svh, 940px);
}

/* The empty space of this box doesn't cover the photo */
.hero__text {
  position: relative;
  z-index: 1;
  width: 100%;
  padding-bottom: min(5vw, 6svh);
}

.hero__name {
  margin: 0;
  font-size: clamp(56px, min(8.4vw, 15svh), 118px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.9;
}

.hero__word {
  display: block;
}

.hero__lead {
  max-width: 400px;
  margin: 3svh 0 0;
  color: var(--color-ink-soft);
  font-size: 20px;
  line-height: 1.45;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 28px;
  margin-top: 3svh;
}

/* Fade up when the hero is ready.
   The movement is short, so a button never escapes from a click */
.hero__up {
  opacity: 0;
}

.hero--ready .hero__up {
  animation: up 0.9s var(--ease-out) var(--delay, 0s) both;
}

@keyframes up {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Tablets and phones: the photo goes on top and the text below */
@media (max-width: 768px) {
  .hero {
    --stage-height: max(520px, calc(100svh - 120px));
  }

  .hero__photo {
    top: -20px;
    right: -10vw;
    bottom: auto;
    width: min(108vw, 56svh);
  }

  .hero__text {
    padding-top: 200px;
  }

  .hero__lead {
    font-size: 18px;
  }
}

/* Less motion: no fall, so no extra space */
@media (prefers-reduced-motion: reduce) {
  .hero {
    height: var(--stage-height);
  }
}
</style>
