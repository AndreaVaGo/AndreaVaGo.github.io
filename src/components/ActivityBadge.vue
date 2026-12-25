<script setup>
defineProps({
  label: { type: String, required: true },
})
</script>

<template>
  <span class="badge">
    <span class="badge__dot" aria-hidden="true">
      <span class="badge__ring" style="--delay: 0s"></span>
      <span class="badge__ring" style="--delay: 0.8s"></span>
      <span class="badge__ring" style="--delay: 1.6s"></span>
    </span>
    {{ label }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--color-ink);
  font-size: 17px;
  white-space: nowrap;
}

/* Pink dot that "breathes", like an online status */
.badge__dot {
  position: relative;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: var(--color-accent);
}

/* Three rings grow and fade one after another */
.badge__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: var(--color-accent);
  animation: pulse 2.4s cubic-bezier(0.2, 0.6, 0.3, 1) var(--delay) infinite;
}

@keyframes pulse {
  from {
    opacity: 0.6;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(2.6);
  }
}

@media (prefers-reduced-motion: reduce) {
  .badge__ring {
    display: none;
  }
}
</style>
