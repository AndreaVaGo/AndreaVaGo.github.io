<script setup>
import { ref, computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const story = computed(() => languageStore.texts.story)

const isPlaying = ref(false)

// Seconds between scenes, and when the first one starts (after the countdown)
const SCENE_TIME = 3.2
const FIRST_SCENE = 4.4

// Simple line drawings for each scene
const icons = {
  counter: ['M6 22h36v18H6z', 'M4 22h40', 'M14 22v-6h8v6', 'M30 30h6', 'M28 10a4 4 0 1 1-8 0a4 4 0 1 1 8 0'],
  terminal: ['M8 10h32v22H8z', 'M18 40h12M24 32v8', 'M15 18l4 3-4 3M23 24h8'],
  browser: ['M6 8h36v30H6z', 'M6 16h36', 'M18 24l-5 4 5 4M30 24l5 4-5 4M26 22l-4 12'],
  team: ['M17 18a5 5 0 1 1-10 0a5 5 0 1 1 10 0', 'M41 18a5 5 0 1 1-10 0a5 5 0 1 1 10 0', 'M29 14a5 5 0 1 1-10 0a5 5 0 1 1 10 0', 'M4 38c0-6 4-10 8-10s8 4 8 10M28 38c0-6 4-10 8-10s8 4 8 10M14 34c0-7 4-12 10-12s10 5 10 12'],
  clock: ['M40 24a16 16 0 1 1-32 0a16 16 0 1 1 32 0', 'M24 14v10l7 5'],
}

function sceneDelay(index) {
  return `${FIRST_SCENE + index * SCENE_TIME}s`
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}
</script>

<template>
  <section id="story" class="cinema" aria-labelledby="story-title">
    <div class="container">
      <header class="cinema__header">
        <div>
          <p class="section-label">{{ story.label }}</p>
          <h2 id="story-title" class="section-title">
            {{ story.title }}<span class="section-title__dot">.</span>
          </h2>
        </div>
        <p class="cinema__intro">{{ story.intro }}</p>
      </header>

      <div class="room" :class="{ 'room--playing': isPlaying }">
        <span class="room__dim" aria-hidden="true"></span>
        <span class="room__beam" aria-hidden="true"></span>

        <div class="stage">
          <div class="screen">
            <span class="screen__countdown" aria-hidden="true"></span>

            <ol class="screen__scenes">
              <li
                v-for="(scene, index) in story.scenes"
                :key="scene.year"
                class="scene"
                :style="{ '--delay': sceneDelay(index) }"
              >
                <span class="scene__year">{{ scene.year }}</span>
                <svg class="scene__icon" viewBox="0 0 48 48" aria-hidden="true">
                  <path v-for="path in icons[scene.icon]" :key="path" :d="path" />
                </svg>
                <span class="scene__title">{{ scene.title }}</span>
                <span class="scene__subtitle">{{ scene.subtitle }}</span>
                <span class="scene__caption">{{ scene.caption }}</span>
              </li>

              <li
                class="scene scene--final"
                :style="{ '--delay': sceneDelay(story.scenes.length) }"
              >
                <span class="scene__year">{{ story.final.year }}</span>
                <span class="scene__title scene__title--big">
                  {{ story.final.title }}<span class="section-title__dot">.</span>
                </span>
                <span class="scene__subtitle">
                  {{ story.final.subtitleStart }}<strong>{{ story.final.subtitleEnd }}</strong>
                </span>
              </li>
            </ol>

            <span class="screen__grain" aria-hidden="true"></span>
            <span class="screen__scratch" aria-hidden="true"></span>
          </div>

          <span class="curtain curtain--left" aria-hidden="true"></span>
          <span class="curtain curtain--right" aria-hidden="true"></span>
        </div>

        <button
          type="button"
          class="ticket"
          :aria-pressed="isPlaying"
          :aria-label="story.ticket.label"
          @click="togglePlay"
        >
          <span class="ticket__main">
            <span class="ticket__room">{{ story.ticket.room }}</span>
            <span class="ticket__film">{{ story.ticket.film }}</span>
            <span class="ticket__seat">
              {{ story.ticket.seat }} ·
              {{ isPlaying ? story.ticket.stop : story.ticket.play }}
            </span>
          </span>
          <span class="ticket__stub">{{ story.ticket.number }}</span>
        </button>

        <div class="seats" aria-hidden="true">
          <div class="seats__row">
            <i v-for="seat in 11" :key="seat" :class="{ 'seats__me': seat === 6 }"></i>
          </div>
          <div class="seats__row">
            <i v-for="seat in 13" :key="seat"></i>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cinema {
  padding: 40px 0 120px;
}

.cinema__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 40px;
  margin-bottom: 40px;
}

.cinema__header .section-label {
  margin: 0;
}

.cinema__intro {
  max-width: 320px;
  margin: 0;
  color: var(--color-muted);
  font-size: 15px;
}

/* ============ The room ============ */
.room {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
  min-height: 820px;
  padding: 70px 16px 24px;
  overflow: hidden;
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  background: radial-gradient(120% 80% at 50% 0%, #1a1a1a, #070707 70%);
}

/* Lights go down */
.room__dim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.55);
  opacity: 0;
  pointer-events: none;
  transition: opacity 1.2s ease;
}

/* Light from the projector, from the back of the room to the screen */
.room__beam {
  position: absolute;
  top: 70px;
  bottom: 0;
  left: 50%;
  z-index: 2;
  width: min(820px, 100% - 32px);
  background: linear-gradient(to top, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.03) 70%);
  clip-path: polygon(0 0, 100% 0, 53% 100%, 47% 100%);
  opacity: 0;
  pointer-events: none;
  transform: translateX(-50%);
  transition: opacity 1s ease;
}

/* ============ Screen and curtains ============ */
.stage {
  position: relative;
  z-index: 3;
  width: min(820px, 100%);
  aspect-ratio: 820 / 400;
}

.screen {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 6px;
  background-color: #111111;
  box-shadow: 0 0 0 10px #050505;
  transition: box-shadow 1s ease;
}

.curtain {
  position: absolute;
  top: -30px;
  bottom: -40px;
  width: 52%;
  background: repeating-linear-gradient(
    90deg,
    #3a0b22 0 18px,
    #5c1236 18px 34px,
    #3a0b22 34px 44px
  );
  box-shadow: inset 0 -30px 40px rgba(0, 0, 0, 0.5);
  transition: transform 1.4s cubic-bezier(0.7, 0, 0.2, 1);
}

.curtain--left {
  left: -2%;
  border-radius: 0 0 40px 0;
}

.curtain--right {
  right: -2%;
  border-radius: 0 0 0 40px;
}

/* ============ Scenes ============ */
.screen__scenes {
  margin: 0;
  padding: 0;
  list-style: none;
}

.scene {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 1.6vw, 14px);
  padding: 16px;
  text-align: center;
  opacity: 0;
}

.scene__year {
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: clamp(10px, 1.4vw, 14px);
  letter-spacing: 0.2em;
}

.scene__icon {
  width: clamp(40px, 9vw, 92px);
  height: clamp(40px, 9vw, 92px);
  fill: none;
  stroke: var(--color-ink);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.scene__title {
  font-size: clamp(22px, 4.4vw, 44px);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}

.scene__title--big {
  font-size: clamp(28px, 5.8vw, 58px);
}

.scene__subtitle {
  color: #9a9a9a;
  font-size: clamp(12px, 1.6vw, 16px);
}

.scene__subtitle strong {
  color: var(--color-accent);
  font-weight: 600;
}

/* Handwritten subtitles at the bottom of the screen */
.scene__caption {
  position: absolute;
  right: 0;
  bottom: clamp(8px, 3vw, 24px);
  left: 0;
  color: #ffe9a8;
  font-family: var(--font-hand);
  font-size: clamp(16px, 2.6vw, 26px);
}

/* 3, 2, 1 like an old film */
.screen__countdown {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: radial-gradient(circle, #2a2a2a, #111111 70%);
  opacity: 0;
}

.screen__countdown::before {
  content: '';
  position: absolute;
  width: 32%;
  aspect-ratio: 1;
  border: 2px solid #555555;
  border-radius: 50%;
}

.screen__countdown::after {
  content: '3';
  color: #dddddd;
  font-family: var(--font-mono);
  font-size: clamp(60px, 14vw, 140px);
  font-weight: 600;
}

.screen__grain {
  position: absolute;
  inset: -50%;
  opacity: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
}

.screen__scratch {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: rgba(255, 255, 255, 0.35);
  opacity: 0;
}

/* ============ Ticket (play button) ============ */
.ticket {
  position: absolute;
  right: 56px;
  bottom: 200px;
  z-index: 5;
  display: flex;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-bg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transform: rotate(-6deg);
  transition: transform 0.3s var(--ease-bounce);
}

.ticket:hover {
  transform: rotate(-2deg) scale(1.05);
}

.ticket__main {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 20px;
  border-radius: 10px 0 0 10px;
  background-color: var(--color-accent);
}

.ticket__room {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.ticket__film {
  max-width: 170px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.ticket__seat {
  font-family: var(--font-mono);
  font-size: 11px;
}

.ticket__stub {
  display: grid;
  place-items: center;
  padding: 16px 14px;
  border-left: 2px dashed rgba(0, 0, 0, 0.45);
  border-radius: 0 10px 10px 0;
  background-color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  writing-mode: vertical-rl;
}

/* ============ Seats ============ */
.seats {
  position: relative;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: auto;
}

.seats__row {
  display: flex;
  gap: 10px;
}

.seats i {
  display: block;
  width: 46px;
  height: 52px;
  border-radius: 14px 14px 6px 6px;
  background-color: #141414;
  box-shadow: inset 0 2px 0 #242424;
}

.seats i.seats__me {
  background-color: var(--color-accent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--color-accent) 60%, transparent);
}

/* ============ Playing ============ */
.room--playing .room__dim {
  opacity: 1;
}

.room--playing .room__beam {
  opacity: 1;
  animation: flicker 0.14s steps(2) infinite;
}

.room--playing .screen {
  box-shadow:
    0 0 0 10px #050505,
    0 0 120px rgba(255, 255, 255, 0.12);
}

.room--playing .curtain--left {
  transform: translateX(-100%);
}

.room--playing .curtain--right {
  transform: translateX(100%);
}

.room--playing .screen__countdown {
  animation: countdown 3.2s 1.2s both;
}

.room--playing .screen__countdown::after {
  animation: numbers 2.4s 1.4s steps(1) both;
}

.room--playing .scene {
  animation: scene 3.2s var(--delay) both;
}

.room--playing .scene__caption {
  animation: caption 3.2s var(--delay) both;
}

.room--playing .scene--final {
  animation: final 1.2s var(--delay) both;
}

.room--playing .screen__grain {
  opacity: 0.14;
  animation: grain 0.3s steps(3) infinite;
}

.room--playing .screen__scratch {
  animation: scratch 1.7s linear infinite;
}

@keyframes flicker {
  50% {
    opacity: 0.85;
  }
}

@keyframes countdown {
  0%,
  90% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@keyframes numbers {
  0% {
    content: '3';
  }
  33% {
    content: '2';
  }
  66% {
    content: '1';
  }
  100% {
    content: '';
  }
}

@keyframes scene {
  0% {
    opacity: 0;
    transform: scale(1.06);
  }
  10%,
  88% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.98);
  }
}

@keyframes caption {
  0%,
  8% {
    opacity: 0;
  }
  18%,
  85% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@keyframes final {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes grain {
  33% {
    transform: translate(-4%, 3%);
  }
  66% {
    transform: translate(3%, -5%);
  }
}

@keyframes scratch {
  0% {
    left: 12%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  40% {
    left: 13%;
    opacity: 0;
  }
  60% {
    left: 78%;
    opacity: 0.8;
  }
  70%,
  100% {
    left: 79%;
    opacity: 0;
  }
}

/* Less motion: skip the film and show the ending */
@media (prefers-reduced-motion: reduce) {
  .room--playing .scene,
  .room--playing .screen__countdown,
  .room--playing .room__beam,
  .room--playing .screen__grain,
  .room--playing .screen__scratch {
    animation: none;
    opacity: 0;
  }

  .room--playing .scene--final {
    animation: none;
    opacity: 1;
  }
}

/* Tablets and phones: the ticket goes under the screen */
@media (max-width: 900px) {
  .room {
    min-height: auto;
    gap: 32px;
    padding-top: 48px;
  }

  .room__beam {
    top: 48px;
  }

  .ticket {
    position: relative;
    right: auto;
    bottom: auto;
  }

  .seats i {
    width: 22px;
    height: 26px;
    border-radius: 8px 8px 4px 4px;
  }

  .seats__row {
    gap: 6px;
  }
}

/* Phones: the screen is small, so no icon and the subtitle goes under the text */
@media (max-width: 640px) {
  .scene__icon {
    display: none;
  }

  .scene__caption {
    position: static;
  }
}
</style>
