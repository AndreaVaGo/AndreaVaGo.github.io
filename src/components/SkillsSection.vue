<script setup>
import { computed } from 'vue'
import StickerLaptop from '@/components/StickerLaptop.vue'
import { stickers } from '@/data/stickers'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const skills = computed(() => languageStore.texts.skills)
</script>

<template>
  <section id="skills" class="skills" aria-labelledby="skills-title">
    <div class="container skills__inner">
      <p class="section-label">{{ skills.label }}</p>
      <h2 id="skills-title" class="section-title">
        {{ skills.title }}<span class="section-title__dot">.</span>
      </h2>
      <p class="skills__intro">{{ skills.intro }}</p>

      <StickerLaptop
        :stickers="stickers"
        :tips="skills.tips"
        :label="skills.laptopLabel"
        :used-note="skills.usedNote"
        :move-hint="skills.moveHint"
        :reset-label="skills.reset"
      />

      <p class="skills__note">{{ skills.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.skills {
  padding: 40px 0 140px;
}

.skills__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.skills__inner .section-label {
  margin: 0;
}

.skills__intro {
  max-width: 540px;
  margin: 16px 0 56px;
  color: var(--color-muted);
  font-size: 17px;
}

.skills__note {
  margin: 16px 0 0;
  color: #bdbdbd;
  font-family: var(--font-hand);
  font-size: 26px;
}
</style>
