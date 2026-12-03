<script setup>
defineProps({
  // Arrays of skills: each group is separated by a thin line
  groups: { type: Array, required: true },
  // Tooltip text for each skill id
  tips: { type: Object, required: true },
  label: { type: String, required: true },
  usedNote: { type: String, required: true },
})
</script>

<template>
  <ul class="dock" :aria-label="label">
    <template v-for="(group, groupIndex) in groups" :key="groupIndex">
      <li v-if="groupIndex > 0" class="dock__separator" aria-hidden="true"></li>

      <li v-for="skill in group" :key="skill.id" class="dock__item">
        <button
          type="button"
          class="dock__icon"
          :class="{ 'dock__icon--used': skill.used }"
          :style="{ backgroundColor: skill.color, color: skill.textColor ?? '#ffffff' }"
          :aria-label="skill.used ? `${tips[skill.id]} · ${usedNote}` : tips[skill.id]"
        >
          <span class="dock__text" :class="{ 'dock__text--long': skill.text.length > 4 }">
            {{ skill.text }}
          </span>
          <span class="dock__tip" aria-hidden="true">{{ tips[skill.id] }}</span>
        </button>
      </li>
    </template>
  </ul>
</template>

<style scoped>
/* Frosted glass bar, like the macOS dock */
.dock {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: 8px;
  /* As wide as the icons, not as the whole page */
  width: fit-content;
  max-width: 100%;
  margin: 0;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: 26px;
  background-color: rgba(30, 30, 30, 0.7);
  backdrop-filter: blur(14px);
  list-style: none;
}

.dock__item {
  display: flex;
}

.dock__separator {
  align-self: center;
  width: 1px;
  height: 50px;
  margin: 0 4px;
  background-color: #3a3a3a;
}

.dock__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  padding: 0;
  border: 0;
  border-radius: 13px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transform-origin: bottom center;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 6px 14px rgba(0, 0, 0, 0.4);
  transition:
    transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1.2),
    margin 0.25s ease;
}

.dock__text--long {
  font-size: 10px;
}

/* Dot under the icons I use in my final project */
.dock__icon--used::after {
  content: '';
  position: absolute;
  bottom: -9px;
  left: 50%;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background-color: var(--color-ink);
}

/* Tooltip with the name */
.dock__tip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  padding: 5px 9px;
  border-radius: 7px;
  background-color: var(--color-ink);
  color: var(--color-bg);
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 4px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.dock__icon:hover .dock__tip,
.dock__icon:focus-visible .dock__tip {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* Magnification: the icon under the mouse grows, its neighbours a bit less */
@media (hover: hover) {
  .dock__icon:hover,
  .dock__icon:focus-visible {
    margin: 0 10px;
    transform: scale(1.5);
  }

  .dock__item:has(+ .dock__item .dock__icon:hover) .dock__icon,
  .dock__item:hover + .dock__item .dock__icon {
    margin: 0 4px;
    transform: scale(1.2);
  }
}

/* Phones: smaller icons that wrap in rows */
@media (max-width: 768px) {
  .dock {
    gap: 14px 10px;
  }

  .dock__separator {
    display: none;
  }

  .dock__icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }
}
</style>
