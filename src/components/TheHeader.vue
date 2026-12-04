<script setup>
import ActivityBadge from '@/components/ActivityBadge.vue'
import LanguageSwitch from '@/components/LanguageSwitch.vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()

const links = [
  { href: '#about', key: 'about' },
  { href: '#story', key: 'journey' },
  { href: '#projects', key: 'projects' },
  { href: '#contact', key: 'contact' },
]
</script>

<template>
  <header class="header">
    <a href="#" class="header__logo" :aria-label="languageStore.texts.nav.home">
      AVG<span class="header__dot">.</span>
    </a>

    <ActivityBadge :label="languageStore.texts.nav.status" />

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
  gap: 16px 36px;
  min-height: 56px;
  font-size: 17px;
}

.header__logo {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-decoration: none;
}

.header__dot {
  color: var(--color-accent);
}

.header__nav {
  display: flex;
  gap: 36px;
  margin-left: auto;
}

.header__link {
  color: var(--color-muted);
  white-space: nowrap;
  text-decoration: none;
  transition: color 0.2s ease;
}

.header__link:hover {
  color: var(--color-ink);
}

@media (max-width: 768px) {
  .header {
    justify-content: space-between;
    gap: 14px 12px;
    font-size: 15px;
  }

  .header__nav {
    order: 3;
    flex-basis: 100%;
    gap: 20px;
    margin-left: 0;
    overflow-x: auto;
  }
}
</style>
