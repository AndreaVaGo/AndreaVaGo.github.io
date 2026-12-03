<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import { heroTiles } from '@/data/heroTiles'
import HeroSignature from '@/components/HeroSignature.vue'
import WordRoll from '@/components/WordRoll.vue'
import FloatingTile from '@/components/FloatingTile.vue'
import TacticalLink from '@/components/TacticalLink.vue'

defineProps({
  // false while the intro is playing, so the animations wait for it
  ready: { type: Boolean, default: true },
})

const languageStore = useLanguageStore()
const hero = computed(() => languageStore.texts.hero)

function slotStyle(tile, index) {
  return {
    left: `${tile.x}%`,
    top: `${tile.y}%`,
    '--from-x': `${tile.fromX}px`,
    '--from-y': `${tile.fromY}px`,
    '--delay': `${index * 0.06}s`,
  }
}

function driftStyle(tile) {
  return {
    '--dx': `${tile.drift[0]}px`,
    '--dy': `${tile.drift[1]}px`,
    '--r': `${tile.rotate}deg`,
    '--time': `${tile.time}s`,
  }
}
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

    <ul class="hero__tiles" :aria-label="hero.tilesLabel">
      <li
        v-for="(tile, index) in heroTiles"
        :key="tile.id"
        class="hero__slot"
        :style="slotStyle(tile, index)"
      >
        <div class="hero__drift" :style="driftStyle(tile)">
          <FloatingTile
            :label="tile.label"
            :chip="hero.tiles[tile.id]"
            :color="tile.color"
            :text-color="tile.textColor"
            :chip-side="tile.x > 50 ? 'left' : 'right'"
          >
            <svg
              v-if="tile.id === 'acompaname'"
              class="hero__heart"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            <template v-else>{{ tile.text }}</template>
          </FloatingTile>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 760px;
}

/* Name, rotating words and buttons, in the middle */
.hero__center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  width: min(640px, 100%);
  text-align: center;
}

.hero__hello {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-muted);
}

.hero__build {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 10px;
  margin: 0;
  font-size: 22px;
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

/* Floating tiles */
.hero__tiles {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__slot {
  position: absolute;
  opacity: 0;
}

.hero--ready .hero__slot {
  animation: enter 0.9s var(--ease-bounce) calc(0.2s + var(--delay)) both;
}

.hero__drift {
  animation: float var(--time) ease-in-out 1.5s infinite;
}

.hero__heart {
  width: 28px;
  height: 28px;
  fill: none;
  stroke: #ffffff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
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

/* Tiles fly in from the center */
@keyframes enter {
  from {
    opacity: 0;
    transform: translate(var(--from-x), var(--from-y)) scale(0.2);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0) rotate(var(--r));
  }
  50% {
    transform: translate(var(--dx), var(--dy)) rotate(calc(var(--r) * -1));
  }
}

/* Tablets and phones: no room for the tiles */
@media (max-width: 900px) {
  .hero {
    min-height: auto;
    padding: 96px 0 64px;
  }

  .hero__tiles {
    display: none;
  }

  .hero__build {
    font-size: 18px;
  }
}
</style>
