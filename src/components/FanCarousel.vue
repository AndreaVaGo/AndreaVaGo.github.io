<script setup>
import { computed } from 'vue'

const props = defineProps({
  // Each item needs: name, kind, image and imageAlt
  items: { type: Array, required: true },
  // Index of the card in front (use it with v-model:active)
  active: { type: Number, default: 0 },
  // Texts: label, prev, next, slide ("Project {n} of {total}") and hint
  texts: { type: Object, required: true },
})

const emit = defineEmits(['update:active'])

const total = computed(() => props.items.length)

// Going past the last card comes back to the first one, and the other way round
function goTo(index) {
  emit('update:active', (index + total.value) % total.value)
}

function next() {
  goTo(props.active + 1)
}

function prev() {
  goTo(props.active - 1)
}

function onKeydown(event) {
  if (event.key === 'ArrowRight') next()
  if (event.key === 'ArrowLeft') prev()
}

// Swipe: if the finger or mouse moves far enough, change card
let startX = null
let dragged = false

function onPointerDown(event) {
  startX = event.clientX
  dragged = false
}

function onPointerUp(event) {
  if (startX === null) return
  const distance = event.clientX - startX
  startX = null

  if (Math.abs(distance) > 50) {
    dragged = true
    distance < 0 ? next() : prev()
  }
}

// A click after a swipe is not a real click
function onCardClick(index) {
  if (dragged) return
  goTo(index)
}

// Position of each card in the fan: 0 is the front card,
// -1 / 1 are the ones just behind on the left / right...
function cardStyle(index) {
  let offset = index - props.active
  if (offset > total.value / 2) offset -= total.value
  if (offset < -total.value / 2) offset += total.value

  return {
    '--offset': offset,
    '--distance': Math.abs(offset),
    zIndex: 10 - Math.abs(offset),
  }
}

function slideLabel(index) {
  return props.texts.slide.replace('{n}', index + 1).replace('{total}', total.value)
}
</script>

<template>
  <div
    class="fan"
    role="group"
    aria-roledescription="carousel"
    :aria-label="texts.label"
    tabindex="0"
    @keydown="onKeydown"
  >
    <div class="fan__stage" @pointerdown="onPointerDown" @pointerup="onPointerUp">
      <figure
        v-for="(item, index) in items"
        :key="item.name"
        class="fan__card"
        :class="{ 'fan__card--active': index === active }"
        :style="cardStyle(index)"
        :aria-label="slideLabel(index)"
        @click="onCardClick(index)"
      >
        <img
          :src="item.image"
          :alt="item.imageAlt"
          class="fan__image"
          width="800"
          height="450"
          draggable="false"
        />
        <figcaption class="fan__caption">
          <span class="fan__number">{{ String(index + 1).padStart(2, '0') }}</span>
          {{ item.name }}
        </figcaption>
      </figure>
    </div>

    <div class="fan__controls">
      <button type="button" class="fan__arrow" :aria-label="texts.prev" @click="prev">←</button>

      <div class="fan__dots">
        <button
          v-for="(item, index) in items"
          :key="item.name"
          type="button"
          class="fan__dot"
          :class="{ 'fan__dot--active': index === active }"
          :aria-label="slideLabel(index)"
          :aria-current="index === active ? 'true' : undefined"
          @click="goTo(index)"
        ></button>
      </div>

      <button type="button" class="fan__arrow" :aria-label="texts.next" @click="next">→</button>
    </div>

    <p class="fan__hint">{{ texts.hint }}</p>
  </div>
</template>

<style scoped>
.fan {
  display: flex;
  flex-direction: column;
  gap: 20px;
  border-radius: var(--radius-lg);
}

.fan__stage {
  position: relative;
  aspect-ratio: 5 / 4;
  touch-action: pan-y;
  user-select: none;
}

/* Cards fanned out like a hand of playing cards */
.fan__card {
  position: absolute;
  top: 12%;
  left: 50%;
  width: 78%;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background-color: var(--color-surface);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
  cursor: pointer;
  filter: brightness(calc(1 - var(--distance) * 0.45));
  transform-origin: 50% 140%;
  transform: translateX(-50%) translateX(calc(var(--offset) * 22%))
    rotate(calc(var(--offset) * 8deg)) scale(calc(1 - var(--distance) * 0.08));
  transition:
    transform 0.6s var(--ease-bounce),
    filter 0.4s ease;
}

.fan__card:not(.fan__card--active):hover {
  filter: brightness(0.8);
}

.fan__image {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  pointer-events: none;
}

.fan__caption {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  font-weight: 600;
}

.fan__number {
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 12px;
}

/* Arrows and dots */
.fan__controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

.fan__arrow {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: none;
  color: var(--color-ink);
  font-size: 16px;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.fan__arrow:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.fan__dots {
  display: flex;
  gap: 8px;
}

.fan__dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background-color: #3a3a3a;
  cursor: pointer;
  transition:
    width 0.3s ease,
    background-color 0.3s ease;
}

.fan__dot--active {
  width: 24px;
  background-color: var(--color-accent);
}

.fan__hint {
  margin: 0;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  text-align: center;
}
</style>
