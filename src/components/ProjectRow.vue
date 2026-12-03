<script setup>
import { computed } from 'vue'
import TacticalLink from '@/components/TacticalLink.vue'

const props = defineProps({
  project: { type: Object, required: true },
  number: { type: String, required: true },
  open: { type: Boolean, default: false },
})

defineEmits(['toggle'])

const panelId = computed(() => `project-panel-${props.number}`)
</script>

<template>
  <article class="project" :class="{ 'project--open': open }">
    <h3 class="project__heading">
      <button
        type="button"
        class="project__row"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="$emit('toggle')"
      >
        <span class="project__number">{{ number }}</span>
        <span class="project__main">
          <span class="project__name">{{ project.name }}</span>
          <span class="project__kind">{{ project.kind }}</span>
        </span>
        <span class="project__meta">{{ project.meta }}<br />{{ project.year }}</span>
        <span class="project__arrow" aria-hidden="true">→</span>
      </button>
    </h3>

    <div v-show="open" :id="panelId" class="project__panel">
      <img
        :src="project.image"
        :alt="project.imageAlt"
        class="project__image"
        width="800"
        height="450"
        loading="lazy"
      />

      <div class="project__details">
        <ul class="project__badges">
          <li
            v-for="badge in project.badges"
            :key="badge.type"
            class="project__badge"
            :class="`project__badge--${badge.type}`"
          >
            {{ badge.label }}
          </li>
        </ul>

        <p class="project__description">{{ project.description }}</p>

        <ul class="project__stack">
          <li v-for="tech in project.stack" :key="tech" class="project__tech">{{ tech }}</li>
        </ul>

        <div class="project__links">
          <TacticalLink v-for="link in project.links" :key="link.url" :href="link.url" external>
            {{ link.label }} ↗
          </TacticalLink>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project {
  border-bottom: 1px solid var(--color-border-soft);
}

.project__heading {
  margin: 0;
  font: inherit;
}

/* The big row you hover and click */
.project__row {
  display: grid;
  grid-template-columns: 70px minmax(0, 1fr) auto 40px;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 120px;
  padding: 16px 0;
  border: 0;
  background: none;
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: padding-left 0.4s var(--ease-out);
}

.project__row:hover,
.project__row:focus-visible,
.project--open .project__row {
  padding-left: 24px;
}

.project__number,
.project__meta {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 13px;
}

.project__meta {
  font-size: 12px;
  text-align: right;
}

.project__main {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.project__name {
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1;
  transition: color 0.3s ease;
}

.project__kind {
  color: var(--color-muted);
  font-size: 15px;
}

.project__arrow {
  color: #5a5a5a;
  font-size: 28px;
  text-align: right;
  transition:
    transform 0.3s ease,
    color 0.3s ease;
}

.project__row:hover .project__name,
.project__row:focus-visible .project__name,
.project--open .project__name {
  color: var(--color-accent);
}

.project__row:hover .project__arrow,
.project__row:focus-visible .project__arrow {
  color: var(--color-accent);
  transform: rotate(-45deg);
}

.project--open .project__arrow {
  color: var(--color-accent);
  transform: rotate(90deg);
}

/* Details when the row is open */
.project__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 40px;
  padding: 8px 0 48px 24px;
}

.project__image {
  width: 100%;
  height: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.project__details {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project__badges,
.project__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.project__badge {
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface-soft);
  color: var(--color-ink-soft);
  font-size: 12px;
  font-weight: 600;
}

.project__badge--live {
  background-color: #0f2a1f;
  color: var(--color-success);
}

.project__badge--wip {
  background-color: #2a230f;
  color: #ffd166;
}

.project__description {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 17px;
  line-height: 1.6;
}

.project__tech {
  padding: 4px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
}

.project__links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 8px;
}

/* Phones */
@media (max-width: 768px) {
  .project__row {
    grid-template-columns: 40px minmax(0, 1fr) 28px;
  }

  .project__meta {
    display: none;
  }

  .project__panel {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-left: 0;
  }
}
</style>
