<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { getChapter, getYear, useLetterCloud } from '@/composables/useLetterCloud'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { journey } from '@/data/journey'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const texts = computed(() => languageStore.texts.journey)
const { scene, stage, progress } = useScrollProgress()
const { start, onPointerMove } = useLetterCloud()

const canvas = ref(null)
const place = ref(null)
const image = ref(null)
const photo = '/images/andrea.webp'

const chapter = computed(() => getChapter(progress.value, journey.length))
const years = journey.map((item) => item.year)
const bigText = computed(() =>
  chapter.value.current === journey.length - 1 ? texts.value.now : getYear(years, chapter.value),
)

// The letters copy my photo and use two fonts, so everything must be loaded before
async function onPhotoLoad() {
  await Promise.all([
    document.fonts?.load("700 12px 'JetBrains Mono'"),
    document.fonts?.load("800 12px 'Inter Tight'"),
  ])
  if (canvas.value) start(canvas.value, place.value, image.value, () => progress.value)
}

onMounted(() => window.addEventListener('pointermove', onPointerMove))
onBeforeUnmount(() => window.removeEventListener('pointermove', onPointerMove))
</script>

<template>
  <section id="journey" ref="scene" class="journey" aria-labelledby="journey-title">
    <div ref="stage" class="journey__stage">
      <!-- The objects are built here, and at the end the letters become my photo -->
      <div ref="place" class="journey__place">
        <img
          ref="image"
          class="journey__photo"
          :style="{ '--photo': chapter.photo }"
          :src="photo"
          alt=""
          width="920"
          height="920"
          @load="onPhotoLoad"
        />
      </div>
      <canvas ref="canvas" class="journey__canvas" aria-hidden="true" />

      <div class="container journey__inner">
        <div class="journey__text">
          <h2 id="journey-title" class="journey__title">{{ texts.title }}</h2>
          <p class="journey__year" aria-hidden="true">{{ bigText }}</p>

          <!-- All the chapters are in the same place, and only the current one is visible -->
          <ol class="journey__chapters">
            <li
              v-for="(item, index) in texts.chapters"
              :key="item.title"
              class="chapter"
              :class="{ 'chapter--current': index === chapter.current }"
            >
              <h3 class="chapter__title">{{ item.title }}</h3>
              <p class="chapter__place">{{ item.place }}</p>
              <p class="chapter__quote">{{ item.quote }}</p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The scene is taller than the screen: the extra space is the time to travel */
.journey {
  --stage-height: max(560px, 100svh);
  height: calc(var(--stage-height) + 4600px);
  font-family: var(--font-display);
}

.journey__stage {
  position: sticky;
  top: 0;
  height: var(--stage-height);
  overflow: hidden;
}

/* A square on the right, in the middle of the height */
.journey__place {
  --place-size: min(50vw, 86svh);
  position: absolute;
  top: calc(50% - var(--place-size) / 2);
  left: calc(71% - var(--place-size) / 2);
  width: var(--place-size);
  height: var(--place-size);
}

/* The same mask as in the hero: my face is a photo and my hair is code */
.journey__photo {
  width: 100%;
  height: 100%;
  opacity: var(--photo);
  mask-image: linear-gradient(68deg, #000 45%, transparent 63%);
}

.journey__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.journey__inner {
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
}

.journey__text {
  width: min(48%, 600px);
}

.journey__title {
  margin: 0;
  color: var(--color-muted);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

/* tabular-nums: all the digits have the same width, so the year doesn't shake */
.journey__year {
  margin: 0;
  font-size: clamp(96px, min(16vw, 32svh), 230px);
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  letter-spacing: -0.065em;
  line-height: 1;
}

.journey__chapters {
  display: grid;
  margin: clamp(8px, 3svh, 28px) 0 0;
  padding: 0;
  list-style: none;
}

/* Hidden with opacity only, so screen readers can read all my journey */
.chapter {
  grid-area: 1 / 1;
  opacity: 0;
  transform: translateY(34px);
  transition:
    opacity 0.4s ease,
    transform 0.6s var(--ease-out);
}

.chapter--current {
  opacity: 1;
  transform: none;
}

.chapter__title {
  margin: 0;
  font-size: clamp(24px, 2.7vw, 38px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.12;
}

.chapter__place {
  margin: 10px 0 0;
  color: var(--color-ink-soft);
  font-size: 18px;
}

.chapter__quote {
  margin: 14px 0 0;
  color: var(--color-accent);
  font-size: 20px;
}

/* Tablets and phones: the object goes on top and the text below */
@media (max-width: 768px) {
  .journey__place {
    --place-size: min(86vw, 50svh);
    top: calc(31% - var(--place-size) / 2);
    left: calc(50% - var(--place-size) / 2);
  }

  .journey__inner {
    align-items: flex-end;
    padding-bottom: 24px;
  }

  .journey__text {
    width: 100%;
  }

  .journey__year {
    font-size: 88px;
  }
}

/* Less motion: a normal list with all the chapters, next to my photo */
@media (prefers-reduced-motion: reduce) {
  .journey,
  .journey__stage {
    height: auto;
    min-height: var(--stage-height);
  }

  .journey__stage {
    position: relative;
  }

  .journey__photo {
    opacity: 1;
  }

  .journey__inner {
    min-height: var(--stage-height);
  }

  .journey__year,
  .chapter__quote {
    display: none;
  }

  .journey__chapters {
    gap: 16px;
  }

  .chapter {
    grid-area: auto;
    opacity: 1;
    transform: none;
  }

  .chapter__title {
    font-size: 21px;
  }

  .chapter__place {
    margin-top: 2px;
    font-size: 16px;
  }
}
</style>
