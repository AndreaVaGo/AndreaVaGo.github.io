<script setup>
import { ref, computed } from 'vue'
import ProjectLaptop from '@/components/ProjectLaptop.vue'
import { getLaptopState, getProjectStop } from '@/composables/useLaptopScene'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const projects = computed(() => languageStore.texts.projects)
const { scene, stage, progress } = useScrollProgress()

// People who prefer less motion get the laptop open, and only the buttons change it
const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
const chosen = ref(0)

const laptop = computed(() =>
  quiet
    ? { open: 1, slide: chosen.value }
    : getLaptopState(progress.value, projects.value.items.length),
)
const current = computed(() => Math.round(laptop.value.slide))

function choose(index) {
  chosen.value = index
  if (quiet) return

  // The scroll decides the project, so we move the scroll to its place
  const distance = scene.value.offsetHeight - stage.value.offsetHeight
  const stop = getProjectStop(index, projects.value.items.length)
  window.scrollTo({ top: scene.value.offsetTop + distance * stop })
}
</script>

<template>
  <section id="projects" ref="scene" class="projects" aria-labelledby="projects-title">
    <div ref="stage" class="projects__stage">
      <div class="projects__counter"></div>

      <div class="container projects__inner">
        <div class="projects__text">
          <h2 id="projects-title" class="projects__title">{{ projects.title }}</h2>

          <div class="projects__buttons" role="group" :aria-label="projects.choose">
            <button
              v-for="(project, index) in projects.items"
              :key="project.name"
              type="button"
              class="projects__button"
              :aria-pressed="index === current"
              @click="choose(index)"
            >
              {{ project.name }}
            </button>
          </div>

          <!-- All the projects are in the same place, and only the current one is visible -->
          <div class="projects__cards">
            <article
              v-for="(project, index) in projects.items"
              :key="project.name"
              class="card"
              :class="{ 'card--current': index === current }"
            >
              <h3 class="card__name">{{ project.name }}</h3>
              <p class="card__kind">{{ project.kind }}</p>
              <p class="card__description">{{ project.description }}</p>
              <p class="card__kind">{{ project.stack.join(', ') }}</p>
              <p class="card__links">
                <a
                  v-for="link in project.links"
                  :key="link.url"
                  :href="link.url"
                  class="card__link"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ link.label }}</a
                >
              </p>
            </article>
          </div>
        </div>

        <div class="projects__laptop">
          <ProjectLaptop :projects="projects.items" :open="laptop.open" :slide="laptop.slide" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The scene is taller than the screen: the extra space is the time to see the projects */
.projects {
  --stage-height: max(560px, 100svh);
  --laptop-width: min(43vw, 640px, 70svh);
  height: calc(var(--stage-height) + 2600px);
  background-color: var(--color-paper);
  color: var(--color-paper-ink);
  font-family: var(--font-display);
}

.projects__stage {
  position: sticky;
  top: 0;
  height: var(--stage-height);
  overflow: hidden;
}

/* The shop counter where the laptop is */
.projects__counter {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 33%;
  background-color: #1b1b1b;
}

.projects__inner {
  position: relative;
  height: 100%;
}

.projects__text {
  width: 44%;
  padding-top: clamp(18px, 15svh - 64px, 84px);
}

.projects__title {
  margin: 0 0 clamp(8px, 10svh - 46px, 44px);
  color: var(--color-paper-muted);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.projects__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: clamp(12px, 8svh - 32px, 36px);
}

.projects__button {
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--color-paper-ink);
  border-radius: var(--radius-pill);
  background-color: transparent;
  color: var(--color-paper-ink);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.projects__button:hover,
.projects__button[aria-pressed='true'] {
  background-color: var(--color-paper-ink);
  color: var(--color-paper);
}

.projects__cards {
  display: grid;
}

/* visibility also hides the links of the other projects from the keyboard */
.card {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.45s ease,
    transform 0.6s var(--ease-out),
    visibility 0.45s;
}

.card--current {
  visibility: visible;
  opacity: 1;
  transform: none;
}

.card__name {
  margin: 0;
  font-size: clamp(38px, min(4.8vw, 8svh), 68px);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1;
}

.card__kind {
  margin: 10px 0 0;
  color: var(--color-paper-muted);
  font-size: 16px;
}

.card__description {
  margin: 12px 0 0;
  font-size: 18px;
  line-height: 1.4;
}

.card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
  margin: 8px 0 0;
}

.card__link {
  padding: 10px 0;
  font-size: 17px;
  font-weight: 600;
  text-underline-offset: 5px;
}

.card__link:hover {
  color: var(--color-paper-muted);
}

.projects__laptop {
  position: absolute;
  right: calc(var(--page-padding) + 4%);
  bottom: calc(33% - 16px);
}

/* Wide screens: there is space on the right, so the laptop goes away from the text */
@media (min-width: 1500px) {
  .projects__laptop {
    right: -20px;
  }
}

/* Tablets and phones: the text goes on top and the laptop below */
@media (max-width: 768px) {
  .projects {
    --laptop-width: clamp(190px, 95svh - 450px, 78vw);
  }

  .projects__counter {
    height: 19%;
  }

  .projects__text {
    width: 100%;
  }

  /* Smaller, so the three buttons fit in one line */
  .projects__buttons {
    gap: 6px;
  }

  .projects__button {
    padding: 0 14px;
    font-size: 14px;
  }

  .projects__laptop {
    right: 11vw;
    bottom: calc(19% - 10px);
  }
}

/* Less motion: no extra scroll */
@media (prefers-reduced-motion: reduce) {
  .projects {
    height: var(--stage-height);
  }
}
</style>
