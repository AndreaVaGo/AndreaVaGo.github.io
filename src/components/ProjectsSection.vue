<script setup>
import { ref, computed } from 'vue'
import FanCarousel from '@/components/FanCarousel.vue'
import ProjectRow from '@/components/ProjectRow.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const projects = computed(() => languageStore.texts.projects)

// The card in front of the fan and the highlighted row are always the same project
const activeIndex = ref(0)

// Only one project open at a time
const openName = ref(null)

function toggle(project, index) {
  openName.value = openName.value === project.name ? null : project.name
  activeIndex.value = index
}
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <div class="container">
      <header class="projects__header">
        <div>
          <p class="section-label">{{ projects.label }}</p>
          <h2 id="projects-title" class="section-title">
            {{ projects.title }}<span class="section-title__dot">.</span>
          </h2>
        </div>
        <p class="projects__hint">{{ projects.hint }}</p>
      </header>

      <div class="projects__layout">
        <FanCarousel
          v-model:active="activeIndex"
          class="projects__fan"
          :items="projects.items"
          :texts="projects.carousel"
        />

        <div class="projects__list">
          <ProjectRow
            v-for="(project, index) in projects.items"
            :key="project.name"
            :project="project"
            :number="String(index + 1).padStart(2, '0')"
            :open="openName === project.name"
            :active="activeIndex === index"
            @toggle="toggle(project, index)"
            @pointerenter="activeIndex = index"
          />

          <a
            href="https://github.com/AndreaVaGo?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="projects__more"
          >
            {{ projects.more }} ↗
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding: 40px 0 120px;
}

.projects__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 40px;
  margin-bottom: 48px;
}

.projects__header .section-label {
  margin: 0;
}

.projects__hint {
  max-width: 300px;
  margin: 0;
  color: var(--color-muted);
  font-size: 15px;
}

/* Fan on the left, list on the right */
.projects__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 56px;
  align-items: start;
}

/* The fan stays on screen while you scroll the list */
.projects__fan {
  position: sticky;
  top: 40px;
}

.projects__list {
  border-top: 1px solid var(--color-border-soft);
}

.projects__more {
  display: inline-block;
  margin-top: 40px;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.projects__more:hover {
  color: var(--color-accent);
}

/* Tablets and phones: fan on top, list below */
@media (max-width: 960px) {
  .projects__layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .projects__fan {
    position: static;
    width: min(520px, 100%);
    margin: 0 auto;
  }
}
</style>
