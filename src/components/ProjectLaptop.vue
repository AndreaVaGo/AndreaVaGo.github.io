<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  projects: { type: Array, required: true },
  // 0 is closed and 1 is open
  open: { type: Number, default: 1 },
  // Which project is on the screen. 0.5 is halfway between the first and the second
  slide: { type: Number, default: 0 },
})

// Position of the mouse in the window, from -1 to 1
const mouse = ref({ x: 0, y: 0 })

function onPointerMove(event) {
  if (event.pointerType === 'touch') return
  mouse.value = {
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: (event.clientY / window.innerHeight) * 2 - 1,
  }
}

onMounted(() => window.addEventListener('pointermove', onPointerMove))
onBeforeUnmount(() => window.removeEventListener('pointermove', onPointerMove))

// CSS does the 3D. Here we only tell it the angles
const angles = computed(() => ({
  // -90 degrees is closed. When it's open it leans back a little
  '--lid': `${-90 + props.open * 98}deg`,
  '--turn-x': `${-20 - mouse.value.y * 5}deg`,
  '--turn-y': `${mouse.value.x * 11 - (1 - props.open) * 24}deg`,
  '--size': 0.86 + props.open * 0.14,
}))
</script>

<template>
  <div class="laptop" :style="angles">
    <div class="laptop__body">
      <div class="laptop__shadow"></div>

      <div class="laptop__base">
        <div class="laptop__keys"></div>
        <div class="laptop__trackpad"></div>
      </div>
      <div class="laptop__edge"></div>

      <div class="laptop__lid">
        <div class="laptop__front">
          <div class="laptop__screen">
            <div class="laptop__reel" :style="{ transform: `translateX(${-slide * 100}%)` }">
              <img
                v-for="project in projects"
                :key="project.name"
                class="laptop__shot"
                :src="project.image"
                :alt="project.imageAlt"
                width="1280"
                height="800"
              />
            </div>
            <!-- The screen is off until the laptop is almost open -->
            <div class="laptop__off" :style="{ opacity: 1 - (open - 0.55) / 0.4 }"></div>
          </div>
        </div>
        <div class="laptop__back" aria-hidden="true">AVG</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* All the measures come from the width, so the laptop grows as one piece */
.laptop {
  --depth: calc(var(--laptop-width) * 0.66);
  width: var(--laptop-width);
  height: calc(var(--laptop-width) * 0.63);
  perspective: 1700px;
  perspective-origin: 50% 30%;
}

/* preserve-3d keeps every piece in the same 3D space.
   The hinge is the bottom line of this box: the lid goes up from it and the base comes forward */
.laptop__body {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 100%;
  transform: rotateX(var(--turn-x)) rotateY(var(--turn-y)) scale(var(--size));
  transition: transform 0.25s ease-out;
}

.laptop__base,
.laptop__shadow {
  position: absolute;
  top: 100%;
  transform-origin: 50% 0;
}

.laptop__base {
  left: 0;
  width: 100%;
  height: var(--depth);
  padding: 4% 6% 0;
  border-radius: 0 0 22px 22px;
  background-color: #d3d3cf;
  transform: rotateX(90deg);
}

.laptop__shadow {
  left: -5%;
  width: 110%;
  height: calc(var(--laptop-width) * 0.8);
  background: radial-gradient(closest-side, rgb(0 0 0 / 0.75) 55%, transparent);
  transform: translateY(16px) rotateX(90deg);
}

/* Two groups of lines draw the gaps between the keys */
.laptop__keys {
  height: 50%;
  border-radius: 8px;
  background-color: #1a1a1a;
  background-image:
    linear-gradient(#b4b4af 4px, transparent 4px),
    linear-gradient(90deg, #b4b4af 4px, transparent 4px);
  background-size:
    100% 20%,
    7.142% 100%;
}

.laptop__trackpad {
  width: 36%;
  height: 32%;
  margin: 3% auto 0;
  border-radius: 8px;
  background-color: #c2c2bd;
}

.laptop__edge {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 13px;
  border-radius: 0 0 14px 14px;
  background-color: #a4a49f;
  transform: translateZ(var(--depth));
}

.laptop__lid {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 100%;
  transform: rotateX(var(--lid));
  transition: transform 0.25s ease-out;
}

/* The lid has two faces, and each one is only seen from its side */
.laptop__front,
.laptop__back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
}

.laptop__front {
  padding: 1.8%;
  border-radius: 20px 20px 0 0;
  background-color: #111111;
}

.laptop__back {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0 0 20px 20px;
  background-color: #cbcbc7;
  color: #8f8f8a;
  font-size: calc(var(--laptop-width) * 0.12);
  font-weight: 800;
  letter-spacing: -0.05em;
  transform: rotateX(180deg) translateZ(2px);
}

.laptop__screen {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: 8px;
  background-color: #0e0e0e;
}

/* The screenshots are in a row, and the row moves to show one at a time */
.laptop__reel {
  display: flex;
  height: 100%;
  transition: transform 0.25s ease-out;
}

.laptop__shot {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.08);
  transition: filter 0.6s ease;
}

.laptop__off {
  position: absolute;
  inset: 0;
  background-color: #050505;
  pointer-events: none;
}

/* The projects show their colors with the mouse, and always on touch screens */
.laptop:hover .laptop__shot {
  filter: none;
}

@media (hover: none) {
  .laptop__shot {
    filter: none;
  }
}
</style>
