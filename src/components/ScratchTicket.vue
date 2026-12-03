<script setup>
import { ref, computed } from 'vue'
import { useScratch } from '@/composables/useScratch'

defineProps({
  receipt: { type: Object, required: true },
  hint: { type: String, required: true },
  revealLabel: { type: String, required: true },
  codeComment: { type: String, required: true },
})

const area = ref(null)
const isPressed = ref(false)
const { maskUrl, revealed, scratch, stop, revealAll } = useScratch()

// The code layer only shows the parts painted on the mask
const codeStyle = computed(() => {
  if (revealed.value || !maskUrl.value) return {}
  const mask = `url(${maskUrl.value})`
  return { maskImage: mask, WebkitMaskImage: mask }
})

function onPointerDown(event) {
  isPressed.value = true
  scratch(event, area.value)
}

// A mouse scratches just by moving; a finger or a pen needs to touch
function onPointerMove(event) {
  if (event.pointerType === 'mouse' || isPressed.value) {
    scratch(event, area.value)
  }
}

function onPointerEnd() {
  isPressed.value = false
  stop()
}
</script>

<template>
  <div class="scratch">
    <div
      ref="area"
      class="scratch__area"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerEnd"
      @pointerleave="onPointerEnd"
      @pointercancel="onPointerEnd"
    >
      <article class="receipt" :aria-label="receipt.label">
        <p class="receipt__shop">{{ receipt.shop }}</p>
        <p class="receipt__served">{{ receipt.served }}</p>

        <dl class="receipt__items">
          <div v-for="item in receipt.items" :key="item.name" class="receipt__row">
            <dt>{{ item.name }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>

        <p class="receipt__row receipt__total">
          <span>{{ receipt.totalLabel }}</span>
          <span>{{ receipt.total }}</span>
        </p>

        <span class="receipt__barcode" aria-hidden="true"></span>
        <p class="receipt__thanks">{{ receipt.thanks }}</p>
      </article>

      <pre
        class="scratch__code"
        :class="{
          'scratch__code--started': maskUrl,
          'scratch__code--revealed': revealed,
        }"
        :style="codeStyle"
        aria-hidden="true"
      ><span class="code__comment">{{ codeComment }}</span>
<span class="code__key">public class</span> Andrea {

  <span class="code__key">String</span> role =
    <span class="code__string">"Full Stack Developer"</span>;

  <span class="code__key">List</span>&lt;<span class="code__key">String</span>&gt; stack = List.of(
    <span class="code__string">"Java"</span>, <span class="code__string">"Spring Boot"</span>,
    <span class="code__string">"Vue"</span>, <span class="code__string">"MySQL"</span>);

  <span class="code__key">boolean</span> testsFirst =
    <span class="code__value">true</span>;
}</pre>
    </div>

    <div class="scratch__footer">
      <p class="scratch__hint">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 2l4 4-9 9-4-4z" />
          <path d="M9 11c-3 0-5 2-5 5 0 2-1 3-2 4 3 1 8 1 10-2 1-2 1-4-1-5" />
        </svg>
        {{ hint }}
      </p>
      <button type="button" class="scratch__button" :disabled="revealed" @click="revealAll">
        {{ revealLabel }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.scratch {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.scratch__area {
  position: relative;
  min-height: 520px;
  overflow: hidden;
  border-radius: 6px;
  cursor: crosshair;
  /* Fingers scratch instead of scrolling the page */
  touch-action: none;
  user-select: none;
}

/* The shop receipt */
.receipt {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 34px 32px;
  background-color: #f4f1ea;
  color: #2b2b2b;
  font-family: var(--font-mono);
  font-size: 15px;
}

.receipt p {
  margin: 0;
}

.receipt__shop {
  font-weight: 600;
  letter-spacing: 0.14em;
  text-align: center;
}

.receipt__served {
  padding-bottom: 14px;
  border-bottom: 1px dashed #9a9a9a;
  color: #6b6b6b;
  font-size: 13px;
  text-align: center;
}

.receipt__items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding-bottom: 14px;
  border-bottom: 1px dashed #9a9a9a;
}

.receipt__row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.receipt__row dd {
  margin: 0;
}

.receipt__total {
  font-size: 17px;
  font-weight: 600;
}

.receipt__barcode {
  height: 46px;
  margin-top: auto;
  background: repeating-linear-gradient(
    90deg,
    #2b2b2b 0 2px,
    transparent 2px 5px,
    #2b2b2b 5px 6px,
    transparent 6px 9px
  );
}

.receipt__thanks {
  color: #6b6b6b;
  font-size: 12px;
  text-align: center;
}

/* The code hidden underneath (it sits on top, behind a mask) */
.scratch__code {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 34px 30px;
  background-color: #0f0f0f;
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1.85;
  white-space: pre;
  opacity: 0;
  pointer-events: none;
  mask-size: 100% 100%;
  -webkit-mask-size: 100% 100%;
  transition: opacity 0.6s ease;
}

.scratch__code--started,
.scratch__code--revealed {
  opacity: 1;
}

.code__comment {
  color: var(--color-muted);
}

.code__key {
  color: var(--color-accent);
}

.code__string {
  color: #a5e8a0;
}

.code__value {
  color: #ff9e64;
}

/* Hint and button */
.scratch__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.scratch__hint {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 13px;
}

.scratch__hint svg {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.scratch__button {
  padding: 8px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background-color: transparent;
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.scratch__button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.scratch__button:disabled {
  opacity: 0.4;
  cursor: default;
}

@media (max-width: 768px) {
  .scratch__area {
    min-height: 480px;
  }

  .receipt,
  .scratch__code {
    padding: 26px 20px;
    font-size: 13px;
  }
}
</style>
