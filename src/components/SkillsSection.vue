<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const skills = computed(() => languageStore.texts.skills)
</script>

<template>
  <section id="skills" class="skills" aria-labelledby="skills-title">
    <h2 id="skills-title" class="container skills__title">{{ skills.title }}</h2>

    <!-- The even rows move to the other side -->
    <ul v-for="(row, index) in skills.rows" :key="index" class="skills__row">
      <li v-for="skill in row" :key="skill" class="skills__item">{{ skill }}</li>
    </ul>

    <div class="container skills__certificates">
      <h2 class="skills__title">{{ skills.certificatesTitle }}</h2>
      <ul class="skills__list">
        <li v-for="certificate in skills.certificates" :key="certificate.name">
          <h3 class="skills__certificate">{{ certificate.name }}</h3>
          <p class="skills__detail">{{ certificate.detail }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* overflow: clip hides the part of the rows that is out of the screen */
.skills {
  padding: clamp(80px, 10vw, 150px) 0;
  overflow: clip;
  background-color: var(--color-paper);
  color: var(--color-paper-ink);
  font-family: var(--font-display);
}

.skills__title {
  margin-top: 0;
  margin-bottom: 24px;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.skills__row {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.4em;
  margin: 0;
  padding: 0 var(--page-padding);
  font-size: clamp(52px, 9.5vw, 150px);
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1.12;
  list-style: none;
}

.skills__row:nth-of-type(even) {
  color: #858580;
}

.skills__item {
  transition: color 0.3s ease;
}

.skills__item:hover {
  color: var(--color-accent-dark);
}

.skills__certificates {
  margin-top: clamp(56px, 7vw, 96px);
}

.skills__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px 48px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills__certificate {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.skills__detail {
  margin: 4px 0 0;
  color: var(--color-paper-muted);
  font-size: 17px;
}

/* The scroll moves the rows, like the words of the about section.
   Each row is one long line, and it travels from its first word to its last one.
   In browsers without this feature the rows stay still and use several lines */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .skills__row {
      flex-wrap: nowrap;
      width: max-content;
      white-space: nowrap;
      animation: slide linear both;
      animation-timeline: view();
      animation-range: cover 10% cover 90%;
    }

    .skills__row:nth-of-type(even) {
      animation-direction: reverse;
    }
  }
}

/* 100% is the width of the row and 100vw the width of the screen */
@keyframes slide {
  to {
    transform: translateX(calc(100vw - 100%));
  }
}
</style>
