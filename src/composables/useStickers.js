import { reactive, ref } from 'vue'

// Keeps a value between a minimum and a maximum
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

// Positions (in % of the board) of stickers you can move around.
// The last sticker you touch goes on top of the others.
export function useStickers(stickers, { max = 92 } = {}) {
  const positions = reactive({})
  const layers = reactive({})
  const topLayer = ref(stickers.length)

  function reset() {
    stickers.forEach((sticker, index) => {
      positions[sticker.id] = { x: sticker.x, y: sticker.y }
      layers[sticker.id] = index + 1
    })
  }

  function moveTo(id, x, y) {
    positions[id] = { x: clamp(x, 0, max), y: clamp(y, 0, max) }
  }

  function nudge(id, dx, dy) {
    moveTo(id, positions[id].x + dx, positions[id].y + dy)
  }

  function bringToFront(id) {
    topLayer.value++
    layers[id] = topLayer.value
  }

  reset()

  return { positions, layers, moveTo, nudge, bringToFront, reset }
}
