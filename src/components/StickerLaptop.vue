<script setup>
import { ref } from 'vue'
import { useStickers } from '@/composables/useStickers'

const props = defineProps({
  stickers: { type: Array, required: true },
  // Tooltip text for each sticker id
  tips: { type: Object, required: true },
  label: { type: String, required: true },
  usedNote: { type: String, required: true },
  moveHint: { type: String, required: true },
  resetLabel: { type: String, required: true },
})

const lid = ref(null)
const { positions, layers, moveTo, nudge, bringToFront, reset } = useStickers(props.stickers)

// ---- Drag with mouse or finger ----
const draggingId = ref(null)
let start = null

function onPointerDown(event, id) {
  draggingId.value = id
  bringToFront(id)
  start = { pointerX: event.clientX, pointerY: event.clientY, ...positions[id] }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event, id) {
  if (draggingId.value !== id) return
  const box = lid.value.getBoundingClientRect()
  const dx = ((event.clientX - start.pointerX) / box.width) * 100
  const dy = ((event.clientY - start.pointerY) / box.height) * 100
  moveTo(id, start.x + dx, start.y + dy)
}

function onPointerUp() {
  draggingId.value = null
}

// ---- Move with the keyboard ----
const keySteps = {
  ArrowLeft: [-2, 0],
  ArrowRight: [2, 0],
  ArrowUp: [0, -2],
  ArrowDown: [0, 2],
}

function onKeydown(event, id) {
  const step = keySteps[event.key]
  if (!step) return
  event.preventDefault()
  bringToFront(id)
  nudge(id, step[0], step[1])
}

function stickerStyle(sticker) {
  return {
    left: `${positions[sticker.id].x}%`,
    top: `${positions[sticker.id].y}%`,
    zIndex: layers[sticker.id],
    '--rotate': `${sticker.rotate}deg`,
    '--size': sticker.size,
    '--color': sticker.color,
    '--text-color': sticker.textColor ?? '#ffffff',
    '--delay': `${(layers[sticker.id] % 6) * 0.08}s`,
  }
}

function stickerLabel(sticker) {
  const used = sticker.used ? ` · ${props.usedNote}` : ''
  return `${props.tips[sticker.id]}${used}. ${props.moveHint}`
}
</script>

<template>
  <div class="laptop">
    <ul ref="lid" class="laptop__lid" :aria-label="label">
      <li
        v-for="sticker in stickers"
        :key="sticker.id"
        class="sticker"
        :class="[`sticker--${sticker.shape}`, { 'sticker--dragging': draggingId === sticker.id }]"
        :style="stickerStyle(sticker)"
      >
        <button
          type="button"
          class="sticker__button"
          :aria-label="stickerLabel(sticker)"
          @pointerdown="onPointerDown($event, sticker.id)"
          @pointermove="onPointerMove($event, sticker.id)"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @keydown="onKeydown($event, sticker.id)"
        >
          <span class="sticker__face">
            {{ sticker.text }}
            <span v-if="sticker.used" class="sticker__star" aria-hidden="true">★</span>
          </span>
          <span class="sticker__curl" aria-hidden="true"></span>
          <span class="sticker__tip" aria-hidden="true">
            {{ tips[sticker.id] }}<template v-if="sticker.used"> · {{ usedNote }}</template>
          </span>
        </button>
      </li>
    </ul>
    <div class="laptop__base" aria-hidden="true"></div>

    <button type="button" class="laptop__reset" @click="reset">↺ {{ resetLabel }}</button>
  </div>
</template>

<style scoped>
.laptop {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

/* Laptop lid: dark aluminium with a logo in the middle */
.laptop__lid {
  position: relative;
  width: min(980px, 100%);
  aspect-ratio: 980 / 560;
  margin: 0;
  padding: 0;
  border-radius: 28px 28px 10px 10px;
  background: linear-gradient(160deg, #2b2b2f, #1a1a1d 55%, #141416);
  box-shadow:
    inset 0 1px 0 #3a3a3f,
    0 40px 80px rgba(0, 0, 0, 0.6);
  list-style: none;
  /* Sizes inside are relative to the lid width (cqw) */
  container-type: inline-size;
}

.laptop__lid::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 7cqw;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, #232326, #1b1b1e);
  box-shadow: inset 0 1px 0 #333333;
  transform: translate(-50%, -50%);
}

.laptop__base {
  width: min(1060px, 100% + 40px);
  height: 18px;
  border-radius: 2px 2px 18px 18px;
  background: linear-gradient(#2c2c2f, #161618);
}

.laptop__reset {
  margin-top: 28px;
  padding: 8px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: none;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.laptop__reset:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

/* ============ Stickers ============ */
.sticker {
  position: absolute;
  width: calc(var(--size) * 100cqw / 980);
  animation: stick 0.5s cubic-bezier(0.2, 0.9, 0.2, 1.2) var(--delay) both;
}

.sticker__button {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: grab;
  touch-action: none;
  transform: rotate(var(--rotate));
  transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.2, 1.3);
}

.sticker__button:hover,
.sticker__button:focus-visible,
.sticker--dragging .sticker__button {
  transform: rotate(calc(var(--rotate) * 0.3)) translateY(-6px) scale(1.06);
}

.sticker--dragging .sticker__button {
  cursor: grabbing;
  transform: rotate(0) scale(1.12);
}

.sticker__face {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 2.4;
  overflow: hidden;
  border: max(2px, 0.4cqw) solid #f4f1ea;
  background-color: var(--color);
  color: var(--text-color);
  font-family: var(--font-mono);
  font-size: max(10px, 1.85cqw);
  font-weight: 700;
  white-space: nowrap;
  box-shadow:
    0 3px 0 rgba(0, 0, 0, 0.35),
    0 10px 18px rgba(0, 0, 0, 0.35);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  transition: clip-path 0.35s ease;
}

.sticker--pill .sticker__face {
  border-radius: 999px;
}

.sticker--circle .sticker__face {
  aspect-ratio: 1;
  border-radius: 50%;
}

.sticker--square .sticker__face {
  aspect-ratio: 1;
  border-radius: 18%;
}

.sticker--hex .sticker__face {
  aspect-ratio: 1;
  border: 0;
  clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%);
}

.sticker--badge .sticker__face {
  aspect-ratio: 1.25;
  border-radius: 14% 14% 40% 40%;
}

/* Vinyl shine that crosses the sticker */
.sticker__face::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.35) 48%, transparent 60%);
  transform: translateX(-120%);
  transition: transform 0.7s ease;
}

.sticker__button:hover .sticker__face::after {
  transform: translateX(120%);
}

.sticker__star {
  position: absolute;
  top: 8%;
  right: 12%;
  color: #ffffff;
  font-size: 0.7em;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.4);
}

/* Peel: the bottom right corner folds back */
.sticker__curl {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: 0;
  border-radius: 0 0 8px 0;
  background: linear-gradient(135deg, transparent 48%, #d8d4ca 50%, #f4f1ea 70%, #bdb8ad);
  box-shadow: -3px -3px 8px rgba(0, 0, 0, 0.35);
  transition:
    width 0.35s ease,
    height 0.35s ease;
}

.sticker__button:hover .sticker__curl,
.sticker__button:focus-visible .sticker__curl,
.sticker--dragging .sticker__curl {
  width: 34%;
  height: 34%;
}

.sticker:not(.sticker--hex) .sticker__button:hover .sticker__face,
.sticker:not(.sticker--hex) .sticker__button:focus-visible .sticker__face,
.sticker--dragging:not(.sticker--hex) .sticker__face {
  clip-path: polygon(0 0, 100% 0, 100% 66%, 66% 100%, 0 100%);
}

/* Tooltip */
.sticker__tip {
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  padding: 7px 11px;
  border-radius: 8px;
  background-color: var(--color-ink);
  color: var(--color-bg);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 6px) rotate(calc(var(--rotate) * -1));
  transition:
    opacity 0.2s ease,
    transform 0.25s ease;
}

.sticker__button:hover .sticker__tip,
.sticker__button:focus-visible .sticker__tip {
  opacity: 1;
  transform: translate(-50%, 0) rotate(calc(var(--rotate) * -0.3));
}

.sticker--dragging .sticker__tip {
  opacity: 0;
}

/* Stickers fall and stick when the page loads */
@keyframes stick {
  from {
    opacity: 0;
    transform: scale(1.6) translateY(-40px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Phones: a taller lid and bigger stickers */
@media (max-width: 640px) {
  .laptop__lid {
    aspect-ratio: 4 / 5;
  }

  .sticker {
    width: calc(var(--size) * 100cqw / 560);
  }

  .sticker__face {
    font-size: max(10px, 3cqw);
  }

  .sticker__tip {
    display: none;
  }
}
</style>
