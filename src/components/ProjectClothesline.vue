<script setup>
defineProps({
  // Each item needs: name, image and imageAlt
  items: { type: Array, required: true },
  // Index of the photo taken down (use it with v-model)
  modelValue: { type: Number, default: 0 },
  label: { type: String, required: true },
})

defineEmits(['update:modelValue'])

// Where each photo hangs: x in % of the line, and how much it sways
const spots = [
  { x: 18, tilt: -4, time: 4.2 },
  { x: 50, tilt: 3, time: 5 },
  { x: 82, tilt: -3, time: 4.6 },
]

// Height of the rope at each spot (the rope is a curve that sags in the middle)
function ropeY(x) {
  const t = x / 100
  return (1 - t) ** 2 * 20 + 2 * (1 - t) * t * 110 + t ** 2 * 20
}

function photoStyle(index) {
  const spot = spots[index % spots.length]
  return {
    left: `${spot.x}%`,
    top: `${ropeY(spot.x)}px`,
    '--tilt': `${spot.tilt}deg`,
    '--time': `${spot.time}s`,
    '--delay': `${index * -1.3}s`,
  }
}
</script>

<template>
  <div class="line">
    <div class="line__track">
      <svg class="line__rope" viewBox="0 0 1000 130" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 20 Q500 110 1000 20" />
      </svg>

      <ul class="line__photos" :aria-label="label">
        <li
          v-for="(item, index) in items"
          :key="item.name"
          class="photo"
          :class="{ 'photo--down': index === modelValue }"
          :style="photoStyle(index)"
        >
          <span class="photo__pin" aria-hidden="true"></span>
          <button
            type="button"
            class="photo__card"
            :aria-pressed="index === modelValue"
            @click="$emit('update:modelValue', index)"
          >
            <img
              :src="item.image"
              :alt="item.imageAlt"
              class="photo__image"
              width="800"
              height="450"
              draggable="false"
            />
            <span class="photo__caption">{{ item.name }}</span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* On small screens the line scrolls sideways */
.line {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}

.line__track {
  position: relative;
  min-width: 860px;
  height: 420px;
}

.line__rope {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 130px;
  overflow: visible;
}

.line__rope path {
  fill: none;
  stroke: #8a7f6e;
  stroke-width: 2.5;
  stroke-linecap: round;
}

/* The rope bounces a little when you touch a photo */
.line__track:has(.photo__card:hover) .line__rope path {
  animation: bounce 0.9s ease-out;
}

.line__photos {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Each photo hangs from its pin and sways */
.photo {
  position: absolute;
  width: 26%;
  transform: translateX(-50%);
}

.photo__pin {
  position: absolute;
  top: -14px;
  left: 50%;
  z-index: 2;
  width: 14px;
  height: 34px;
  margin-left: -7px;
  border-radius: 4px;
  background: linear-gradient(90deg, #d94d93, var(--color-accent) 50%, #d94d93);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

.photo__card {
  display: block;
  width: 100%;
  padding: 12px 12px 0;
  border: 0;
  border-radius: 4px;
  background-color: #f4f1ea;
  color: #2b2b2b;
  font: inherit;
  cursor: pointer;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.55);
  transform-origin: 50% 0;
  transform: rotate(var(--tilt));
  animation: sway var(--time) ease-in-out var(--delay) infinite;
  transition:
    transform 0.4s var(--ease-bounce),
    box-shadow 0.4s ease;
}

.photo__card:hover {
  animation: swing 1.2s ease-out;
}

.photo__image {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  pointer-events: none;
}

.photo__caption {
  display: block;
  padding: 10px 0 14px;
  font-family: var(--font-hand);
  font-size: 26px;
  line-height: 1;
}

/* The chosen photo is taken down: still, bigger and lit */
.photo--down {
  z-index: 3;
}

.photo--down .photo__card {
  animation: none;
  transform: translateY(24px) rotate(0) scale(1.06);
  box-shadow:
    0 0 0 3px var(--color-accent),
    0 30px 60px rgba(0, 0, 0, 0.6);
}

.photo--down .photo__pin {
  opacity: 0;
  transition: opacity 0.3s ease;
}

@keyframes sway {
  0%,
  100% {
    transform: rotate(var(--tilt));
  }
  50% {
    transform: rotate(calc(var(--tilt) * -1));
  }
}

@keyframes swing {
  0% {
    transform: rotate(var(--tilt));
  }
  25% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(-6deg);
  }
  75% {
    transform: rotate(3deg);
  }
  100% {
    transform: rotate(var(--tilt));
  }
}

@keyframes bounce {
  0%,
  100% {
    d: path('M0 20 Q500 110 1000 20');
  }
  30% {
    d: path('M0 20 Q500 128 1000 20');
  }
  60% {
    d: path('M0 20 Q500 102 1000 20');
  }
}

@media (max-width: 768px) {
  .line__track {
    height: 380px;
  }

  .photo__caption {
    font-size: 22px;
  }
}
</style>
