import { ref, onMounted, onBeforeUnmount } from 'vue'

const LIGHT = 300
const HEAVY = 900

// How close the mouse is to a letter: 1 is on top of it, and 0 is far away.
// It draws a soft hill, so the next letters get heavier too
export function getCloseness(distance, range) {
  return Math.exp(-((distance / range) ** 2))
}

// Without a mouse a wave crosses the word. Each letter goes a bit later than the one before
export function getWave(seconds, index) {
  return 0.5 + 0.5 * Math.sin(seconds * 2 - index * 0.6)
}

// From 0 (light) to 1 (heavy)
export function getWeight(strength) {
  return Math.round(LIGHT + (HEAVY - LIGHT) * strength)
}

// The letters of a title get heavier when the mouse is near
export function useHeavyLetters() {
  const title = ref(null)
  let frame = 0
  let mouse = null
  let strengths = []

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return
    mouse = { x: event.clientX, y: event.clientY }
  }

  function loop(now) {
    frame = requestAnimationFrame(loop)

    // Nothing to do when the title is out of the screen
    const box = title.value.getBoundingClientRect()
    if (box.bottom < 0 || box.top > window.innerHeight) return

    const isNear = mouse && mouse.y > box.top - box.height && mouse.y < box.bottom + box.height
    const letters = [...title.value.querySelectorAll('[data-letter]')]

    // First we measure all the letters and then we change them: mixing both is slow
    const targets = letters.map((letter, index) => {
      if (!isNear) return getWave(now / 1000, index)
      const { left, width } = letter.getBoundingClientRect()
      return getCloseness(mouse.x - left - width / 2, box.width * 0.14)
    })

    letters.forEach((letter, index) => {
      // Each frame we only walk a part of the way, so the change is soft
      const current = strengths[index] ?? 0
      strengths[index] = current + (targets[index] - current) * 0.12
      letter.style.fontWeight = getWeight(strengths[index])
    })
  }

  onMounted(() => {
    // People who prefer less motion see the title with its normal weight
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    window.addEventListener('pointermove', onPointerMove)
    frame = requestAnimationFrame(loop)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', onPointerMove)
    cancelAnimationFrame(frame)
  })

  return { title }
}
