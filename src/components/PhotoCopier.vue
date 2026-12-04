<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'

const props = defineProps({
  // Text copied to the clipboard
  value: { type: String, required: true },
  // Texts: label, slip, button, idle, copying, copied, error and hint
  texts: { type: Object, required: true },
  // How long the copy takes (ms)
  duration: { type: Number, default: 1600 },
})

// idle → copying → copied (or error)
const state = ref('idle')
let timer = null

const display = computed(() => props.texts[state.value])

async function copy() {
  clearTimeout(timer)
  state.value = 'copying'

  let copied = true
  try {
    await navigator.clipboard.writeText(props.value)
  } catch {
    // Old browsers or no permission: the visitor can copy the link by hand
    copied = false
  }

  timer = setTimeout(() => {
    state.value = copied ? 'copied' : 'error'
  }, props.duration)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <figure class="copier" :class="`copier--${state}`" :aria-label="texts.label">
    <!-- Lid and glass with the slip of paper -->
    <div class="copier__top" aria-hidden="true">
      <span class="copier__lid"></span>
      <div class="copier__glass">
        <span class="copier__slip">{{ texts.slip }}</span>
        <span class="copier__lamp"></span>
      </div>
    </div>

    <!-- Body with display and button -->
    <div class="copier__body">
      <p class="copier__display" role="status">{{ display }}</p>
      <button
        type="button"
        class="copier__button"
        :disabled="state === 'copying'"
        @click="copy"
      >
        {{ texts.button }}
      </button>
    </div>

    <!-- Tray where the copy comes out -->
    <div class="copier__tray" aria-hidden="true">
      <span class="copier__paper">{{ texts.slip }}</span>
    </div>

    <figcaption class="copier__hint">{{ texts.hint }}</figcaption>
  </figure>
</template>

<style scoped>
.copier {
  position: relative;
  width: min(420px, 100%);
  margin: 0;
  perspective: 900px;
}

/* ============ Top: lid and glass ============ */
.copier__top {
  position: relative;
  height: 96px;
}

.copier__glass {
  position: absolute;
  inset: 22px 24px 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, #23324a, #1b2638);
}

/* The slip lies face down, so through the glass it reads backwards */
.copier__slip {
  padding: 8px 12px;
  background-color: #f4f1ea;
  color: #2b2b2b;
  font-family: var(--font-mono);
  font-size: 10px;
  transform: scaleX(-1);
  opacity: 0.85;
}

/* Light that sweeps across the glass while copying */
.copier__lamp {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -20%;
  width: 18%;
  background: linear-gradient(90deg, transparent, rgba(190, 255, 220, 0.85), transparent);
  opacity: 0;
}

.copier__lid {
  position: absolute;
  top: 0;
  right: 12px;
  left: 12px;
  z-index: 2;
  height: 30px;
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(#45464c, #2e2f34);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  transform-origin: 50% 0;
  transition: transform 0.5s var(--ease-bounce);
}

/* ============ Body ============ */
.copier__body {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  border-radius: 14px;
  background: linear-gradient(160deg, #eceef1, #cfd1d6);
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 20px 40px rgba(0, 0, 0, 0.5);
}

.copier__display {
  min-width: 130px;
  margin: 0;
  padding: 10px 12px;
  border-radius: 6px;
  background-color: #10241b;
  color: var(--color-success);
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.08em;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.6);
}

.copier--error .copier__display {
  color: #ffd166;
}

.copier__button {
  padding: 12px 16px;
  border: 0;
  border-radius: 10px;
  background-color: var(--color-accent);
  color: var(--color-bg);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 5px 0 var(--color-accent-dark);
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease;
}

.copier__button:hover {
  transform: translateY(2px);
  box-shadow: 0 3px 0 var(--color-accent-dark);
}

.copier__button:active,
.copier__button:disabled {
  transform: translateY(5px);
  box-shadow: 0 0 0 var(--color-accent-dark);
}

.copier__button:disabled {
  cursor: progress;
}

/* ============ Tray and copy ============ */
.copier__tray {
  position: relative;
  height: 70px;
  margin: 0 40px;
  overflow: hidden;
  border-radius: 0 0 12px 12px;
  background: linear-gradient(#b7b9c0, #9fa1a8);
}

.copier__paper {
  position: absolute;
  top: 0;
  right: 16px;
  left: 16px;
  display: grid;
  place-items: center;
  height: 52px;
  background-color: #ffffff;
  color: #2b2b2b;
  font-family: var(--font-mono);
  font-size: 11px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transform: translateY(-100%);
  transition: transform 0.7s var(--ease-bounce);
}

.copier__hint {
  margin-top: 16px;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  text-align: center;
}

/* ============ States ============ */
.copier--copying .copier__lid {
  transform: rotateX(-60deg);
}

.copier--copying .copier__lamp {
  opacity: 1;
  animation: sweep 0.8s ease-in-out 2;
}

.copier--copied .copier__paper {
  transform: translateY(8px);
}

@keyframes sweep {
  from {
    left: -20%;
  }
  to {
    left: 100%;
  }
}
</style>
