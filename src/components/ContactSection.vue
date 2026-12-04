<script setup>
import { computed } from 'vue'
import PhotoCopier from '@/components/PhotoCopier.vue'
import TacticalLink from '@/components/TacticalLink.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const contact = computed(() => languageStore.texts.contact)
const footer = computed(() => languageStore.texts.footer)
const year = new Date().getFullYear()

const LINKEDIN = 'https://www.linkedin.com/in/andrea-vallina-gonzalez/'
const GITHUB = 'https://github.com/AndreaVaGo'

// Each letter of the title waves a little after the one before.
// Letters are grouped in words, so a word never breaks in two lines.
const words = computed(() => {
  let index = 0
  return contact.value.title.split(' ').map((word) =>
    [...word].map((letter) => ({ letter, delay: `${index++ * 0.08}s` })),
  )
})
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div class="container contact__inner">
      <div class="contact__text">
        <p class="section-label">{{ contact.label }}</p>

        <h2 id="contact-title" class="contact__title" :aria-label="contact.title">
          <template v-for="(word, wordIndex) in words" :key="wordIndex">
            <span class="contact__word" aria-hidden="true">
              <span
                v-for="(item, index) in word"
                :key="index"
                class="contact__letter"
                :style="{ '--delay': item.delay }"
                >{{ item.letter }}</span
              >
            </span>
            {{ ' ' }}
          </template>
        </h2>

        <p class="contact__intro">{{ contact.intro }}</p>

        <div class="contact__links">
          <TacticalLink :href="LINKEDIN" primary external>LinkedIn ↗</TacticalLink>
          <TacticalLink :href="GITHUB" external>GitHub ↗</TacticalLink>
        </div>
      </div>

      <PhotoCopier :value="LINKEDIN" :texts="contact.copier" />
    </div>

    <footer class="footer">
      <p class="footer__name" aria-hidden="true">ANDREA</p>
      <p class="container footer__line">
        © {{ year }} Andrea Vallina González · {{ footer.madeWith }} ·
        <span class="footer__tests">✓ {{ footer.tests }}</span>
      </p>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  padding: 80px 0 0;
  border-top: 1px solid var(--color-border-soft);
}

.contact__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 56px;
  align-items: center;
}

.contact__text .section-label {
  margin: 0;
}

/* Big title where every letter waves */
.contact__title {
  margin: 20px 0 0;
  font-size: clamp(52px, 8vw, 108px);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1;
}

.contact__word {
  display: inline-block;
  white-space: nowrap;
}

.contact__letter {
  display: inline-block;
  animation: wave 2.4s ease-in-out var(--delay) infinite;
}

/* The question mark at the end in pink */
.contact__word:last-of-type .contact__letter:last-child {
  color: var(--color-accent);
}

.contact__intro {
  max-width: 480px;
  margin: 24px 0 0;
  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.6;
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

/* ============ Footer ============ */
.footer {
  margin-top: 96px;
  padding-bottom: 32px;
  overflow: hidden;
}

/* Giant name made of moving pink dots */
.footer__name {
  margin: 0;
  background-image: radial-gradient(circle, var(--color-accent) 2.2px, transparent 2.8px);
  background-size: 9px 9px;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: clamp(90px, 24vw, 330px);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.85;
  text-align: center;
  animation: dots 6s linear infinite;
  transition: background-size 0.5s var(--ease-bounce);
}

.footer__name:hover {
  background-size: 15px 15px;
}

.footer__line {
  margin-top: 24px;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  text-align: center;
}

.footer__tests {
  color: var(--color-success);
}

@keyframes wave {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

@keyframes dots {
  to {
    background-position: 40px 20px;
  }
}

@media (max-width: 860px) {
  .contact__inner {
    grid-template-columns: 1fr;
  }

  .contact :deep(.copier) {
    justify-self: center;
  }
}
</style>
