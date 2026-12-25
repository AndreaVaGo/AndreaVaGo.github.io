<script setup>
import { computed } from 'vue'
import { useHeavyLetters } from '@/composables/useHeavyLetters'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const contact = computed(() => languageStore.texts.contact)
const footer = computed(() => languageStore.texts.footer)
const year = new Date().getFullYear()

const LINKEDIN = 'https://www.linkedin.com/in/andrea-vallina-gonzalez/'
const GITHUB = 'https://github.com/AndreaVaGo'

const { title } = useHeavyLetters()
const letters = computed(() => [...contact.value.title])
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div class="container">
      <!-- Screen readers read the aria-label, not the loose letters -->
      <div class="contact__heading">
        <h2
          id="contact-title"
          ref="title"
          class="contact__title"
          :aria-label="contact.title"
          :style="{ '--letters': letters.length }"
        >
          <span v-for="(letter, index) in letters" :key="index" data-letter aria-hidden="true">{{
            letter
          }}</span>
        </h2>
      </div>

      <div class="contact__content">
        <p class="contact__intro">{{ contact.intro }}</p>

        <div class="contact__links">
          <a :href="LINKEDIN" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a :href="GITHUB" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>

      <footer class="contact__footer">
        © {{ year }} Andrea Vallina González. {{ footer.madeWith }}
      </footer>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: clamp(80px, 10vw, 150px) 0 32px;
  overflow: clip;
  font-family: var(--font-display);
}

/* cqw is the width of this box: 100cqw is all of it */
.contact__heading {
  container-type: inline-size;
}

/* A long title needs smaller letters to fit in one line */
.contact__title {
  margin: 0;
  font-size: calc(174cqw / var(--letters));
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1.1;
  text-transform: lowercase;
  white-space: pre;
}

.contact__content {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px 80px;
  margin-top: 40px;
}

.contact__intro {
  flex: 1 1 320px;
  max-width: 480px;
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 20px;
  line-height: 1.5;
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 40px;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.contact__links a {
  padding: 8px 0;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  transition: color 0.3s ease;
}

.contact__links a:hover {
  color: var(--color-accent);
}

.contact__footer {
  margin-top: 80px;
  color: var(--color-muted);
  font-size: 15px;
}
</style>
