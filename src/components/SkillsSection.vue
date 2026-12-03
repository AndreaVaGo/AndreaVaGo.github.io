<script setup>
import { computed } from 'vue'
import SkillsDock from '@/components/SkillsDock.vue'
import { skillGroups } from '@/data/skills'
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

      <SkillsDock
        :groups="skillGroups"
        :tips="skills.tips"
        :label="skills.dockLabel"
        :used-note="skills.usedNote"
      />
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
  max-width: 520px;
  margin: 16px 0 110px;
  color: var(--color-muted);
  font-size: 17px;
}

@media (max-width: 768px) {
  .skills__intro {
    margin-bottom: 56px;
  }
}
</style>
