<script setup>
import { ref, computed } from 'vue'
import ProjectClothesline from '@/components/ProjectClothesline.vue'
import ProjectDetails from '@/components/ProjectDetails.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const projects = computed(() => languageStore.texts.projects)

// The photo taken down from the line, shown in detail below
const selectedIndex = ref(0)
const selectedProject = computed(() => projects.value.items[selectedIndex.value])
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

      <ProjectClothesline
        v-model="selectedIndex"
        :items="projects.items"
        :label="projects.lineLabel"
      />

      <ProjectDetails :project="selectedProject" />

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
  margin-bottom: 40px;
}

.projects__header .section-label {
  margin: 0;
}

.projects__hint {
  max-width: 320px;
  margin: 0;
  color: var(--color-muted);
  font-size: 15px;
}

.projects__more {
  display: inline-block;
  margin-top: 32px;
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
