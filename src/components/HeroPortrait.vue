<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useCodePortrait } from '@/composables/useCodePortrait'

const props = defineProps({
  alt: { type: String, required: true },
  // Starts the animation (the hero waits for the intro)
  play: { type: Boolean, default: true },
})

// Files in /public are used by their URL. With :src Vue leaves the text as it is;
// with a plain src it would try to import the file, and that breaks the tests on Windows
const photo = '/images/andrea.webp'

const portrait = ref(null)
const image = ref(null)
const canvas = ref(null)
const cells = ref(null)
const { readPhoto, start, onPointerMove } = useCodePortrait()

// The photo must be loaded before we can read its pixels, and the font before we draw
async function onPhotoLoad() {
  await document.fonts?.load("700 12px 'JetBrains Mono'")
  if (image.value) cells.value = readPhoto(image.value)
}

// The letters fall when the photo is ready and the intro has finished
watch([cells, () => props.play], () => {
  if (cells.value && props.play) start(portrait.value, canvas.value, cells.value)
})

const followMouse = (event) => onPointerMove(event, portrait.value)
onMounted(() => window.addEventListener('pointermove', followMouse))
onBeforeUnmount(() => window.removeEventListener('pointermove', followMouse))
</script>

<template>
  <div ref="portrait" class="portrait" :class="{ 'portrait--play': play }">
    <canvas ref="canvas" class="portrait__code" aria-hidden="true" />
    <img
      ref="image"
      class="portrait__photo"
      :src="photo"
      :alt="alt"
      width="920"
      height="920"
      @load="onPhotoLoad"
    />
  </div>
</template>

<style scoped>
/* Two layers in the same place: below, my portrait made of code; on top, the photo.
   The photo has a mask with two holes, and the code is seen through them */
.portrait {
  position: relative;
  container-type: inline-size;
}

.portrait__code {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* First hole: my hair. Second hole: a lens that follows the mouse */
.portrait__photo {
  position: relative;
  width: 100%;
  height: auto;
  opacity: 0;
  mask-image:
    linear-gradient(68deg, #000 45%, transparent 63%),
    radial-gradient(
      circle 15cqw at var(--lens-x, -50%) var(--lens-y, -50%),
      transparent 40%,
      #000 100%
    );
  mask-composite: intersect;
}

/* The photo appears when the letters have arrived */
.portrait--play .portrait__photo {
  animation: appear 1.3s ease 1.7s forwards;
}

@keyframes appear {
  to {
    opacity: 1;
  }
}

/* Less motion: the photo is there from the beginning */
@media (prefers-reduced-motion: reduce) {
  .portrait--play .portrait__photo {
    animation-delay: 0s;
  }
}
</style>
