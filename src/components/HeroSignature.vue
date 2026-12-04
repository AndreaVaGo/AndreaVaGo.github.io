<script setup>
defineProps({
  // Starts drawing the signature (the hero waits for the intro)
  play: { type: Boolean, default: true },
})
</script>

<template>
  <h1 class="signature" :class="{ 'signature--play': play }" aria-label="Andrea Vallina González">
    <svg class="signature__svg" viewBox="0 0 900 300" aria-hidden="true">
      <text class="signature__line" x="450" y="128" font-size="150">Andrea</text>
      <text class="signature__line signature__line--second" x="450" y="250" font-size="110">
        Vallina González
      </text>
      <path
        class="signature__underline"
        pathLength="1"
        d="M150 285 C 330 262, 560 300, 760 270"
      />
      <circle class="signature__dot" cx="790" cy="262" r="9" />
    </svg>
  </h1>
</template>

<style scoped>
.signature {
  width: 100%;
  margin: 0;
  line-height: 0;
}

.signature__svg {
  width: 100%;
  max-width: 980px;
  height: auto;
  overflow: visible;
}

/* The letters are drawn with their outline first, then filled */
.signature__line {
  font-family: var(--font-hand);
  font-weight: 700;
  text-anchor: middle;
  fill: transparent;
  stroke: var(--color-ink);
  stroke-width: 1.5;
  stroke-linejoin: round;
  stroke-dasharray: 3200;
  stroke-dashoffset: 3200;
}

.signature__underline {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.signature__dot {
  fill: var(--color-accent);
  transform: scale(0);
  transform-box: fill-box;
  transform-origin: center;
}

.signature--play .signature__line {
  animation:
    draw 2.6s cubic-bezier(0.45, 0, 0.25, 1) 0.1s forwards,
    fill 0.7s ease 2.1s forwards;
}

.signature--play .signature__line--second {
  animation-delay: 1s, 2.6s;
}

.signature--play .signature__underline {
  animation: draw 0.8s cubic-bezier(0.3, 0, 0.2, 1) 2.8s forwards;
}

.signature--play .signature__dot {
  animation: pop 0.35s cubic-bezier(0.2, 0.9, 0.2, 1.6) 3.4s forwards;
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes fill {
  to {
    fill: var(--color-ink);
  }
}

@keyframes pop {
  to {
    transform: scale(1);
  }
}
</style>
