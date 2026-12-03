import { ref, getCurrentInstance, onBeforeUnmount } from 'vue'

const SYMBOLS = '&%$#@!*?/<>'

function randomSymbol() {
  return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
}

// Shows the first `revealed` letters and hides the rest behind random symbols.
// Spaces are always kept, so the words keep their shape.
export function scramble(finalText, revealed) {
  return [...finalText]
    .map((char, index) => (index < revealed || char === ' ' ? char : randomSymbol()))
    .join('')
}

// Decrypt effect: the text starts as symbols and the real letters
// appear one by one, from left to right.
export function useScramble(finalText, { duration = 1200, interval = 50 } = {}) {
  const text = ref(scramble(finalText, 0))
  let timer = null

  function stop() {
    clearInterval(timer)
    timer = null
  }

  function start() {
    stop()
    const totalSteps = Math.ceil(duration / interval)
    let step = 0

    return new Promise((resolve) => {
      timer = setInterval(() => {
        step++
        const revealed = Math.floor((step / totalSteps) * finalText.length)
        text.value = scramble(finalText, revealed)

        if (step >= totalSteps) {
          stop()
          text.value = finalText
          resolve()
        }
      }, interval)
    })
  }

  // Inside a component, clean the timer when it disappears
  if (getCurrentInstance()) {
    onBeforeUnmount(stop)
  }

  return { text, start, stop }
}
