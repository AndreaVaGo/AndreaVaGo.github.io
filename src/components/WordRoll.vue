<script setup>
import { computed } from 'vue'

const props = defineProps({
  words: { type: Array, required: true },
  // Starts the animation (the hero waits for the intro)
  play: { type: Boolean, default: true },
  // Seconds each word stays on screen
  interval: { type: Number, default: 2.5 },
})

// The longest word reserves the width, so the text around doesn't jump
const longestWord = computed(() =>
  props.words.reduce((longest, word) => (word.length > longest.length ? word : longest), ''),
)

const cycle = computed(() => props.words.length * props.interval)
</script>

<template>
  <span class="roll" :class="{ 'roll--play': play }" :style="{ '--cycle': `${cycle}s` }">
    <span class="roll__spacer" aria-hidden="true">{{ longestWord }}</span>
    <span
      v-for="(word, index) in words"
      :key="word"
      class="roll__word"
      :class="{ 'roll__word--accent': index % 2 === 1, 'roll__word--first': index === 0 }"
      :style="{ '--delay': `${index * interval}s` }"
      aria-hidden="true"
    >
      {{ word }}
    </span>
    <span class="visually-hidden">{{ words.join(', ') }}</span>
  </span>
</template>

<style scoped>
.roll {
  position: relative;
  display: inline-block;
  perspective: 600px;
  text-align: left;
}

.roll__spacer {
  visibility: hidden;
  white-space: nowrap;
}

/* Each word rolls in from below and rolls out to the top, like a 3D drum */
.roll__word {
  position: absolute;
  top: 0;
  left: 0;
  white-space: nowrap;
  opacity: 0;
  transform-origin: 50% 50% -0.5em;
}

.roll__word--accent {
  color: var(--color-accent);
}

.roll--play .roll__word {
  animation: roll var(--cycle) cubic-bezier(0.6, 0, 0.2, 1) var(--delay) infinite both;
}

/* Timings for 4 words: each one is visible for a quarter of the cycle */
@keyframes roll {
  0% {
    opacity: 0;
    transform: rotateX(-90deg);
  }
  4%,
  22% {
    opacity: 1;
    transform: rotateX(0);
  }
  26%,
  100% {
    opacity: 0;
    transform: rotateX(90deg);
  }
}

/* Less motion: just show the first word */
@media (prefers-reduced-motion: reduce) {
  .roll--play .roll__word {
    animation: none;
  }

  .roll__word--first {
    opacity: 1;
  }
}
</style>
