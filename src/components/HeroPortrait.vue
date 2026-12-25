<script setup>
defineProps({
  alt: { type: String, required: true },
  // Starts the animation (the hero waits for the intro)
  play: { type: Boolean, default: true },
})

// Files in /public are used by their URL. With :src Vue leaves the text as it is;
// with a plain src it would try to import the file, and that breaks the tests on Windows
const photo = '/images/andrea.webp'
</script>

<template>
  <img
    class="portrait"
    :class="{ 'portrait--play': play }"
    :src="photo"
    :alt="alt"
    width="920"
    height="920"
  />
</template>

<style scoped>
/* The photo has a transparent background, so it comes out of the dark page */
.portrait {
  width: 100%;
  height: auto;
  opacity: 0;
}

.portrait--play {
  animation: emerge 1.6s ease-out forwards;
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
