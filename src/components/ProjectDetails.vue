<script setup>
import TacticalLink from '@/components/TacticalLink.vue'

defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="details" aria-live="polite">
    <div class="details__head">
      <h3 class="details__name">{{ project.name }}</h3>
      <p class="details__kind">{{ project.kind }} · {{ project.year }}</p>
    </div>

    <div class="details__body">
      <ul class="details__badges">
        <li
          v-for="badge in project.badges"
          :key="badge.type"
          class="details__badge"
          :class="`details__badge--${badge.type}`"
        >
          {{ badge.label }}
        </li>
      </ul>

      <p class="details__description">{{ project.description }}</p>

      <ul class="details__stack">
        <li v-for="tech in project.stack" :key="tech" class="details__tech">{{ tech }}</li>
      </ul>

      <div class="details__links">
        <TacticalLink v-for="link in project.links" :key="link.url" :href="link.url" external>
          {{ link.label }} ↗
        </TacticalLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.details {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 40px;
  padding: 40px 0;
  border-top: 1px solid var(--color-border-soft);
  border-bottom: 1px solid var(--color-border-soft);
}

.details__name {
  margin: 0;
  color: var(--color-accent);
  font-size: clamp(40px, 6vw, 64px);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1;
}

.details__kind {
  margin: 12px 0 0;
  color: var(--color-muted);
  font-size: 15px;
}

.details__body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.details__badges,
.details__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.details__badge {
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface-soft);
  color: var(--color-ink-soft);
  font-size: 12px;
  font-weight: 600;
}

.details__badge--live {
  background-color: #0f2a1f;
  color: var(--color-success);
}

.details__badge--wip {
  background-color: #2a230f;
  color: #ffd166;
}

.details__description {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 17px;
  line-height: 1.6;
}

.details__tech {
  padding: 4px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
}

.details__links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .details {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
