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
  padding: 9px 18px 9px 15px;
  border: 1px solid #1f3b2e;
  border-radius: var(--radius-pill);
  background-color: #0c1712;
  color: #c9efd9;
  font-size: 15px;
  white-space: nowrap;
}

/* Green dot that "breathes", like an online status */
.badge__dot {
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-success);
  box-shadow: 0 0 10px var(--color-success);
}

/* Three rings grow and fade one after another */
.badge__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: var(--color-success);
  animation: pulse 2.4s cubic-bezier(0.2, 0.6, 0.3, 1) var(--delay) infinite;
}

@keyframes pulse {
  from {
    opacity: 0.7;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(3.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .badge__ring {
    display: none;
  }
}
</style>
