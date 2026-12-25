<script setup>
defineProps({
  href: { type: String, required: true },
  // Light button for the main action
  primary: { type: Boolean, default: false },
  // Opens in a new tab
  external: { type: Boolean, default: false },
})
</script>

<template>
  <a
    :href="href"
    class="tac"
    :class="{ 'tac--primary': primary }"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
</template>

<style scoped>
/* A simple pill that shrinks a little when you press it */
.tac {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 50px;
  padding: 0 26px;
  border: 1px solid var(--color-muted);
  border-radius: var(--radius-pill);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s var(--ease-out),
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.tac:hover {
  border-color: var(--color-ink);
  background-color: var(--color-ink);
  color: var(--color-bg);
}

.tac:active {
  transform: scale(0.96);
}

.tac--primary {
  border-color: var(--color-ink);
  background-color: var(--color-ink);
  color: var(--color-bg);
}

.tac--primary:hover {
  border-color: var(--color-accent);
  background-color: var(--color-accent);
}
</style>
