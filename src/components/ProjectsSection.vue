<script setup>
import { ref, reactive, computed } from 'vue'
import ProjectRow from '@/components/ProjectRow.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const projects = computed(() => languageStore.texts.projects)

// Only one project open at a time
const openName = ref(null)

function toggle(name) {
  openName.value = openName.value === name ? null : name
}

// Floating preview that follows the mouse over the list
const list = ref(null)
const hoveredName = ref(null)
const pointer = reactive({ x: 0, y: 0 })

function onPointerMove(event) {
  const box = list.value.getBoundingClientRect()
  pointer.x = event.clientX - box.left
  pointer.y = event.clientY - box.top
}

// No preview for the open project: its screenshot is already on screen
const previewName = computed(() =>
  hoveredName.value === openName.value ? null : hoveredName.value,
)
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

      <div
        ref="list"
        class="projects__list"
        @pointermove="onPointerMove"
        @pointerleave="hoveredName = null"
      >
        <ProjectRow
          v-for="(project, index) in projects.items"
          :key="project.name"
          :project="project"
          :number="String(index + 1).padStart(2, '0')"
          :open="openName === project.name"
          @toggle="toggle(project.name)"
          @pointerenter="hoveredName = project.name"
        />

        <div
          class="preview"
          :class="{ 'preview--visible': previewName }"
          :style="{ transform: `translate(${pointer.x}px, ${pointer.y}px)` }"
          aria-hidden="true"
        >
          <img
            v-for="project in projects.items"
            :key="project.name"
            :src="project.image"
            alt=""
            class="preview__image"
            :class="{ 'preview__image--active': previewName === project.name }"
            width="800"
            height="450"
          />
        </div>
      </div>

      <a
        href="https://github.com/AndreaVaGo?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        class="projects__more"
      >
        {{ projects.more }} ↗
      </a>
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

.projects__list {
  position: relative;
  border-top: 1px solid var(--color-border-soft);
}

/* While you hover the list, the other projects fade back */
.projects__list:hover :deep(.project__name) {
  color: #4a4a4a;
}

.projects__list:hover :deep(.project__row:hover .project__name),
.projects__list :deep(.project--open .project__name) {
  color: var(--color-accent);
}

/* Preview card that follows the mouse */
.preview {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: 360px;
  margin: -115px 0 0 40px;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 16px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.3s ease,
    transform 0.12s linear;
}

.preview--visible {
  opacity: 1;
}

.preview__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  opacity: 0;
  transform: scale(1.08) rotate(-3deg);
  transition:
    opacity 0.3s ease,
    transform 0.45s var(--ease-bounce);
}

.preview__image--active {
  opacity: 1;
  transform: scale(1) rotate(0);
}

/* Touch screens have no hover: no preview, just the details */
@media (hover: none) {
  .preview {
    display: none;
  }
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
</style>
