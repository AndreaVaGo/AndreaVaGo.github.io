<script setup>
defineProps({
  // Accessible name, like "Java"
  label: { type: String, required: true },
  // Text of the little bubble that appears on hover or focus
  chip: { type: String, required: true },
  color: { type: String, default: '#2a2a2a' },
  textColor: { type: String, default: '#ffffff' },
  // Which side the bubble opens to
  chipSide: {
    type: String,
    default: 'right',
    validator: (value) => ['left', 'right'].includes(value),
  },
})
</script>

<template>
  <button
    type="button"
    class="tile"
    :style="{ backgroundColor: color, color: textColor }"
    :aria-label="`${label}: ${chip}`"
  >
    <slot>{{ label }}</slot>
    <span class="tile__chip" :class="`tile__chip--${chipSide}`" aria-hidden="true">
      {{ chip }}
    </span>
  </button>
</template>

<style scoped>
.tile {
  position: relative;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border: 0;
  border-radius: 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: transform 0.35s var(--ease-bounce);
}

.tile:hover,
.tile:focus-visible {
  z-index: 3;
  transform: translateY(-10px) scale(1.12);
}

/* Bubble with the explanation */
.tile__chip {
  position: absolute;
  top: 50%;
  padding: 10px 14px;
  border-radius: 12px;
  background-color: var(--color-ink);
  color: var(--color-bg);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.3s var(--ease-bounce);
}

.tile__chip--right {
  left: calc(100% + 14px);
  transform: translate(-8px, -50%);
}

.tile__chip--left {
  right: calc(100% + 14px);
  transform: translate(8px, -50%);
}

.tile:hover .tile__chip,
.tile:focus-visible .tile__chip {
  opacity: 1;
  transform: translate(0, -50%);
}
</style>
