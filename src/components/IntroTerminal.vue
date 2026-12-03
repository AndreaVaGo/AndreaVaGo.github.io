<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useScramble } from '@/composables/useScramble'

const emit = defineEmits(['done'])

const { text: name, start: startScramble } = useScramble('andrea vallina gonzález', {
  duration: 1100,
})

// typing → name → burst → leaving
const phase = ref('typing')
const timers = []
let finished = false

function later(ms, callback) {
  timers.push(setTimeout(callback, ms))
}

function finish() {
  if (finished) return
  finished = true
  timers.forEach(clearTimeout)
  emit('done')
}

onMounted(() => {
  later(1300, () => {
    phase.value = 'name'
    startScramble()
  })
  later(2900, () => (phase.value = 'burst'))
  later(3600, () => (phase.value = 'leaving'))
  later(4000, finish)

  // Any key or click skips the intro
  window.addEventListener('keydown', finish)
  window.addEventListener('pointerdown', finish)
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  window.removeEventListener('keydown', finish)
  window.removeEventListener('pointerdown', finish)
})
</script>

<template>
  <div class="intro" :class="`intro--${phase}`" aria-hidden="true">
    <div class="intro__terminal">
      <p class="intro__line">
        <span class="intro__prompt">$</span>
        <span class="intro__command">npm run andrea</span>
      </p>

      <template v-if="phase !== 'typing'">
        <p class="intro__line intro__line--muted">&gt; building portfolio…</p>
        <p class="intro__name">
          {{ name }}<span class="intro__cursor"></span>
        </p>
      </template>
    </div>

    <span class="intro__burst"></span>

    <p class="intro__skip">press any key to skip</p>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  overflow: hidden;
  background-color: var(--color-bg);
  font-family: var(--font-mono);
  /* Clicks go through, so the page is never blocked */
  pointer-events: none;
  transition: opacity 0.4s ease;
}

.intro--leaving {
  opacity: 0;
}

.intro__terminal {
  position: relative;
  z-index: 1;
  width: min(640px, 100% - 40px);
}

.intro__line {
  margin: 0 0 10px;
  font-size: 16px;
  color: var(--color-ink);
}

.intro__line--muted {
  color: var(--color-muted);
}

.intro__prompt {
  margin-right: 10px;
  color: var(--color-accent);
}

/* The command types itself, letter by letter */
.intro__command {
  display: inline-block;
  width: 0;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
  animation: type 1s steps(14) 0.2s forwards;
}

.intro__name {
  margin: 28px 0 0;
  font-size: clamp(26px, 5vw, 52px);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-ink);
}

.intro__cursor {
  display: inline-block;
  width: 0.5em;
  height: 0.9em;
  margin-left: 6px;
  background-color: var(--color-accent);
  vertical-align: -0.1em;
  animation: blink 1s steps(2) infinite;
}

/* Pink circle that grows and fills the screen */
.intro__burst {
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--color-accent);
  transform: scale(0);
  transition: transform 0.7s cubic-bezier(0.7, 0, 0.2, 1);
}

.intro--burst .intro__burst,
.intro--leaving .intro__burst {
  transform: scale(80);
}

.intro__skip {
  position: absolute;
  bottom: 28px;
  margin: 0;
  font-size: 12px;
  color: var(--color-muted);
}

@keyframes type {
  to {
    width: 14ch;
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
