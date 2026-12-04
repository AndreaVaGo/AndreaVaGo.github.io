<script setup>
defineProps({
  href: { type: String, required: true },
  // Pink button for the main action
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
    <span aria-hidden="true">[</span>
    <slot />
    <span aria-hidden="true">]</span>
  </a>
</template>

<style scoped>
/* A button with depth: it sinks when you hover and press it */
.tac {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 50px;
  padding: 0 22px;
  border: 1px solid #2e2e2e;
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow:
    0 6px 0 #000000,
    0 6px 0 1px #2e2e2e;
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease;
}

.tac:hover {
  transform: translateY(3px);
  box-shadow:
    0 3px 0 #000000,
    0 3px 0 1px #2e2e2e;
}

.tac:active {
  transform: translateY(6px);
  box-shadow:
    0 0 0 #000000,
    0 0 0 1px #2e2e2e;
}

.tac--primary {
  border-color: var(--color-accent);
  background-color: var(--color-accent);
  color: var(--color-bg);
  box-shadow: 0 6px 0 var(--color-accent-dark);
}

.tac--primary:hover {
  box-shadow: 0 3px 0 var(--color-accent-dark);
}

.tac--primary:active {
  box-shadow: 0 0 0 var(--color-accent-dark);
}
</style>
