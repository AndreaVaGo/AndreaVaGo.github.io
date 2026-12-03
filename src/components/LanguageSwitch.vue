<script setup>
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const languages = ['es', 'en']
</script>

<template>
  <div class="language-switch" role="group" aria-label="Language">
    <template v-for="(language, index) in languages" :key="language">
      <span v-if="index > 0" class="language-switch__slash" aria-hidden="true">/</span>
      <button
        type="button"
        class="language-switch__button"
        :class="{ 'language-switch__button--active': languageStore.lang === language }"
        :aria-pressed="languageStore.lang === language"
        @click="languageStore.setLanguage(language)"
      >
        {{ language.toUpperCase() }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.language-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-muted);
}

.language-switch__button {
  padding: 4px 2px;
  border: none;
  background-color: transparent;
  color: var(--color-muted);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease;
}

.language-switch__button:hover,
.language-switch__button--active {
  color: var(--color-ink);
}
</style>
