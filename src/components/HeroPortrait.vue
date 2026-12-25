<script setup>
import { ref } from 'vue'
import { useCodePortrait } from '@/composables/useCodePortrait'

defineProps({
  alt: { type: String, required: true },
  // Starts the animation (the hero waits for the intro)
  play: { type: Boolean, default: true },
})

// Files in /public are used by their URL. With :src Vue leaves the text as it is;
// with a plain src it would try to import the file, and that breaks the tests on Windows
const photo = '/images/andrea.webp'

const image = ref(null)
const canvas = ref(null)
const { readPhoto, draw } = useCodePortrait()

// The photo must be loaded before we can read its pixels, and the font before we draw
async function onPhotoLoad() {
  await document.fonts?.load("700 12px 'JetBrains Mono'")
  if (canvas.value) draw(canvas.value, readPhoto(image.value))
}
</script>

<template>
  <div class="portrait" :class="{ 'portrait--play': play }">
    <img
      ref="image"
      class="portrait__photo"
      :src="photo"
      :alt="alt"
      width="920"
      height="920"
      @load="onPhotoLoad"
    />
    <canvas ref="canvas" class="portrait__code" width="1840" height="1840" aria-hidden="true" />
  </div>
</template>

<style scoped>
/* Two layers in the same place: the photo and the same photo made of code.
   Each one has a mask, so my face is a photo and my hair turns into code */
.portrait {
  position: relative;
  opacity: 0;
}

.portrait--play {
  animation: emerge 1.6s ease-out forwards;
}

.portrait__photo {
  width: 100%;
  height: auto;
  mask-image: linear-gradient(68deg, #000 45%, transparent 63%);
}

.portrait__code {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mask-image: linear-gradient(68deg, transparent 45%, #000 63%);
}

@keyframes emerge {
  from {
    opacity: 0;
    transform: scale(1.04);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
