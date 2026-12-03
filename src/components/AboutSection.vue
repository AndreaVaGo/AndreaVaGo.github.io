<script setup>
import { computed } from 'vue'
import ScratchTicket from '@/components/ScratchTicket.vue'
import { useInView } from '@/composables/useInView'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const about = computed(() => languageStore.texts.about)
const { target, isVisible } = useInView({ threshold: 0.3 })
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <div class="container about__inner">
      <div class="about__text">
        <p class="section-label">{{ about.label }}</p>

        <h2 id="about-title" class="section-title">
          {{ about.titleLine1 }}<br />
          {{ about.titleLine2 }}<span class="section-title__dot">.</span>
        </h2>

        <p class="about__paragraph">
          {{ about.textStart }}<strong>{{ about.textHighlight }}</strong>{{ about.textEnd }}
        </p>
        <p class="about__paragraph">{{ about.paragraph2 }}</p>

        <dl ref="target" class="about__stats" :class="{ 'about__stats--visible': isVisible }">
          <div v-for="stat in about.stats" :key="stat.label" class="stat">
            <dt class="stat__label">{{ stat.label }}</dt>
            <dd class="stat__value">
              <span class="visually-hidden">{{ stat.prefix }}{{ stat.value }}{{ stat.suffix }}</span>
              <span aria-hidden="true">
                {{ stat.prefix }}<span class="stat__number" :style="{ '--to': stat.value }"></span
                ><span class="stat__suffix">{{ stat.suffix }}</span>
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <ScratchTicket
        :receipt="about.receipt"
        :hint="about.scratchHint"
        :reveal-label="about.scratchReveal"
        :code-comment="about.codeComment"
      />
    </div>
  </section>
</template>

<style scoped>
/* Lets the browser animate a number from 0 to --to */
@property --num {
  syntax: '<integer>';
  inherits: false;
  initial-value: 0;
}

.about {
  padding: 100px 0 120px;
}

/* Two columns: text | ticket */
.about__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 460px;
  gap: 72px;
  align-items: center;
}

.about__text {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.about__text .section-label,
.about__text .section-title {
  margin: 0;
}

.about__paragraph {
  max-width: 520px;
  margin: 0;
  color: var(--color-muted);
  font-size: 19px;
  line-height: 1.6;
}

.about__paragraph strong {
  color: var(--color-ink);
  font-weight: 500;
}

/* Three numbers that count up when they appear */
.about__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin: 8px 0 0;
}

.stat {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border-soft);
}

.stat__value {
  margin: 0;
  font-size: 52px;
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1;
}

.stat__label {
  color: var(--color-muted);
  font-size: 14px;
}

.stat__number {
  counter-reset: num var(--num);
}

.stat__number::after {
  content: counter(num);
}

.about__stats--visible .stat__number {
  animation: count 2.2s var(--ease-out) forwards;
}

.stat__suffix {
  color: var(--color-accent);
}

@keyframes count {
  to {
    --num: var(--to);
  }
}

/* Tablets and phones: one column */
@media (max-width: 960px) {
  .about {
    padding: 72px 0;
  }

  .about__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .stat__value {
    font-size: 40px;
  }
}
</style>
