<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const about = computed(() => languageStore.texts.about)

// Each word lights up on its own, so we need them one by one
const words = computed(() => about.value.statement.split(' '))
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <div class="container">
      <h2 id="about-title" class="about__statement">
        <template v-for="(word, index) in words" :key="index">
          <span class="about__word" :style="{ '--index': index }">{{ word }}</span
          >{{ ' ' }}
        </template>
      </h2>

      <p class="about__paragraph">{{ about.paragraph }}</p>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: clamp(96px, 13vw, 200px) 0;
  font-family: var(--font-display);
}

.about__statement {
  margin: 0;
  font-size: clamp(38px, 6.6vw, 92px);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.04;
  text-wrap: balance;
}

.about__paragraph {
  max-width: 560px;
  margin: clamp(40px, 6vw, 80px) 0 0 auto;
  color: var(--color-ink-soft);
  font-size: 20px;
  line-height: 1.5;
}

/* The scroll is the clock of this animation: view() goes from 0% (the word appears
   at the bottom of the screen) to 100% (it leaves at the top). Each word starts a
   little later than the one before.
   In browsers without this feature the words are just white from the beginning */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .about__word {
      display: inline-block;
      animation: light-up linear both;
      animation-timeline: view();
      animation-range: cover calc(12% + var(--index) * 0.5%) cover calc(30% + var(--index) * 0.5%);
    }
  }
}

@keyframes light-up {
  from {
    opacity: 0.14;
  }
  to {
    opacity: 1;
  }
}
</style>
