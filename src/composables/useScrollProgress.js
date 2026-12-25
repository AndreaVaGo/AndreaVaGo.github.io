import { ref, onMounted, onBeforeUnmount } from 'vue'

// A scene is taller than the screen, and its stage stays still while we scroll the rest.
// This tells how much of the scene we have scrolled: 0 is the beginning and 1 the end.
export function getProgress(sceneTop, sceneHeight, stageHeight) {
  const distance = sceneHeight - stageHeight
  if (distance <= 0) return 0

  return Math.min(1, Math.max(0, -sceneTop / distance))
}

export function useScrollProgress() {
  const scene = ref(null)
  const stage = ref(null)
  const progress = ref(0)

  function update() {
    const box = scene.value.getBoundingClientRect()
    progress.value = getProgress(box.top, box.height, stage.value.offsetHeight)
  }

  onMounted(() => {
    update()
    // passive: we promise not to block the scroll, so it stays smooth
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  })

  return { scene, stage, progress }
}
