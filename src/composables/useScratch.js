import { ref, getCurrentInstance, onBeforeUnmount } from 'vue'

// Points every `step` px between two points, so a fast swipe leaves no gaps
export function pointsBetween(from, to, step = 8) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y)
  const count = Math.max(1, Math.ceil(distance / step))

  return Array.from({ length: count }, (_, index) => ({
    x: from.x + ((to.x - from.x) * (index + 1)) / count,
    y: from.y + ((to.y - from.y) * (index + 1)) / count,
  }))
}

// Scratch effect: we paint circles on a hidden canvas and use that
// drawing as a CSS mask, so only the scratched parts are shown.
export function useScratch({ radius = 34 } = {}) {
  const maskUrl = ref('')
  const revealed = ref(false)

  let canvas = null
  let context = null
  let lastPoint = null
  let frame = 0

  // The canvas is created on the first scratch, with the size of the area
  function setup(width, height) {
    canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    context = canvas.getContext('2d')
  }

  function pointFrom(event, element) {
    const box = element.getBoundingClientRect()
    if (!canvas) setup(box.width, box.height)
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  function paint(point) {
    context.beginPath()
    context.arc(point.x, point.y, radius, 0, Math.PI * 2)
    context.fill()
  }

  // Turning the canvas into an image is slow: do it once per frame at most
  function updateMask() {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      maskUrl.value = canvas.toDataURL()
    })
  }

  function scratch(event, element) {
    const point = pointFrom(event, element)
    if (!context) return

    const points = lastPoint ? pointsBetween(lastPoint, point) : [point]
    points.forEach(paint)
    lastPoint = point
    updateMask()
  }

  function stop() {
    lastPoint = null
  }

  function revealAll() {
    revealed.value = true
  }

  if (getCurrentInstance()) {
    onBeforeUnmount(() => cancelAnimationFrame(frame))
  }

  return { maskUrl, revealed, scratch, stop, revealAll }
}
