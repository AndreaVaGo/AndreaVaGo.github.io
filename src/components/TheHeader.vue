<script setup>
import LanguageSwitch from '@/components/LanguageSwitch.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()

const links = [
  { href: '#projects', key: 'projects' },
  { href: '#about', key: 'about' },
  { href: '#journey', key: 'journey' },
  { href: '#contact', key: 'contact' },
]
</script>

<template>
  <header class="header">
    <a href="#" class="header__logo" :aria-label="languageStore.texts.nav.home">AVG</a>

    <nav class="header__nav" :aria-label="languageStore.texts.nav.label">
      <a v-for="link in links" :key="link.key" :href="link.href" class="header__link">
        {{ languageStore.texts.nav[link.key] }}
      </a>
    </nav>

    <LanguageSwitch />
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 32px;
  min-height: 56px;
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 500;
}

.header__logo {
  padding: 10px 0;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
}

.header__nav {
  display: flex;
  gap: 32px;
}

.header__link {
  padding: 10px 0;
  color: var(--color-ink);
  white-space: nowrap;
  text-decoration: none;
  transition: color 0.2s ease;
}

.header__link:hover {
  color: var(--color-muted);
}

/* Phones: the menu goes to its own line */
@media (max-width: 768px) {
  .header {
    font-size: 15px;
  }

  .header__nav {
    order: 3;
    flex-basis: 100%;
    justify-content: space-between;
    gap: 12px;
  }
}
</style>
