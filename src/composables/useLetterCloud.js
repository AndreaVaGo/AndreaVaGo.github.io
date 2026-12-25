import { getCurrentInstance, onBeforeUnmount } from 'vue'
import { journey, SHEET } from '@/data/journey'
import { makeStamps } from '@/utils/letterStamps'
import { limit, ease } from '@/utils/numbers'

// Pixels darker than this stay empty
const DARKEST = 0.13

// Step 1: from the scroll (0 to 1) to the chapter.
// from and to are two chapters, and mix says how far we are between them.
export function getChapter(progress, total) {
  const last = total - 1
  // A quarter of a chapter more at the end, to have time to see my photo
  const point = progress * (last + 0.25)
  const from = Math.min(last - 1, Math.floor(point))
  // The object stays still for a while (0.42) and then it changes
  const mix = limit((point - from - 0.42) / 0.58)

  return {
    from,
    to: from + 1,
    mix,
    current: mix > 0.5 ? from + 1 : from,
    // From 0 to 1 at the very end, when the letters become my photo
    photo: ease((point - last + 0.02) / 0.2),
  }
}

// The big number runs from one year to the next one
export function getYear(years, { from, to, mix }) {
  return Math.round(years[from] + (years[to] - years[from]) * ease(mix))
}

// Step 2: read a drawing and take one point every few pixels (step).
// x and y go from -0.5 to 0.5, so 0 is the center.
export function readPoints(pixels, size, step) {
  const points = []

  // Letters are taller than wide, so the columns are closer than the rows
  for (let y = step / 2; y < size; y += step) {
    for (let x = step * 0.38; x < size; x += step * 0.76) {
      const index = (Math.floor(y) * size + Math.floor(x)) * 4
      const red = pixels[index]
      const green = pixels[index + 1]
      const alpha = pixels[index + 3]
      const light = (red / 255) * (alpha / 255)

      if (light > DARKEST) {
        points.push({ x: x / size - 0.5, y: y / size - 0.5, light, pink: red - green > 70 })
      }
    }
  }

  return points
}

// Step 3: where a letter is when it travels from one object to another.
// k goes from 0 to 1. In the middle of the trip the letters turn like a whirlwind.
export function travel(start, end, k, letter) {
  const middle = Math.sin(k * Math.PI)
  const x = start.x + (end.x - start.x) * k
  const y = start.y + (end.y - start.y) * k

  const angle = middle * (0.7 + letter.turn * 1.3)
  const distance = 1 + middle * letter.turn * 0.55

  return {
    x: (x * Math.cos(angle) - y * Math.sin(angle)) * distance,
    y: (x * Math.sin(angle) + y * Math.cos(angle)) * distance,
    z: middle * letter.depth * 1.1,
  }
}

// Step 4: turn a point in space, and calculate how big it looks.
// The points that are close to us look bigger: that is the perspective.
export function rotate(point, angleX, angleY) {
  const x = point.x * Math.cos(angleY) + point.z * Math.sin(angleY)
  const depth = point.z * Math.cos(angleY) - point.x * Math.sin(angleY)
  const y = point.y * Math.cos(angleX) - depth * Math.sin(angleX)
  const z = depth * Math.cos(angleX) + point.y * Math.sin(angleX)
  const scale = 2.4 / (2.4 - z)

  return { x: x * scale, y: y * scale, scale }
}

// A cloud of letters that builds the objects of my journey
export function useLetterCloud() {
  let frame = 0
  let stamps = null
  let letters = []
  let shapes = []
  let mouse = null
  let turn = { x: 0, y: 0 }

  // Letters without a place in the drawing float around it, like dust
  function makeDust(size) {
    const angle = Math.random() * Math.PI * 2
    const distance = 0.5 + Math.random() * 0.55

    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance * 0.8,
      light: 0.1 + Math.random() * 0.22,
      pink: false,
      dust: true,
      size,
    }
  }

  // Every object needs the same number of letters, because the same letters build them all
  function makeShape(chapter, photo, amount) {
    const sheet = document.createElement('canvas')
    sheet.width = SHEET
    sheet.height = SHEET
    const pen = sheet.getContext('2d')
    pen.lineWidth = 15
    pen.lineCap = 'round'
    pen.lineJoin = 'round'
    chapter.draw(pen, photo)
    const pixels = pen.getImageData(0, 0, SHEET, SHEET).data

    // With a bigger step there are fewer points: we look for the first one that fits
    let step = 5
    let points = readPoints(pixels, SHEET, step)
    while (points.length > amount) {
      step += 0.25
      points = readPoints(pixels, SHEET, step)
    }

    while (points.length < amount) points.push(makeDust(0.018))

    const text = chapter.letters.replaceAll(' ', '')
    return (
      points
        .map((point, index) => ({
          size: step / SHEET,
          ...point,
          letter: text[index % text.length],
          order: point.x + (Math.random() - 0.5) * 0.7,
        }))
        // Letters travel more or less from left to left and from right to right
        .sort((one, other) => one.order - other.order)
    )
  }

  function prepare(canvas, photo) {
    const sharpness = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = canvas.offsetWidth * sharpness
    canvas.height = canvas.offsetHeight * sharpness

    // Phones move fewer letters
    const amount = canvas.offsetWidth < 769 ? 1500 : 3000
    if (letters.length !== amount) {
      letters = Array.from({ length: amount }, () => ({
        delay: Math.random(),
        turn: Math.random(),
        depth: Math.random() - 0.5,
      }))
      shapes = journey.map((chapter) => makeShape(chapter, photo, amount))
    }

    const styles = getComputedStyle(canvas)
    const colors = ['--color-ink', '--color-accent'].map((name) => styles.getPropertyValue(name))
    const text = journey.map((chapter) => chapter.letters).join('')
    stamps = makeStamps(text, Math.round(26 * sharpness), colors)
  }

  function draw(canvas, place, progress, seconds) {
    const context = canvas.getContext('2d')
    const sharpness = canvas.width / canvas.offsetWidth
    const chapter = getChapter(progress, journey.length)
    const isLast = chapter.to === journey.length - 1

    // place is the square of the page where the objects are built
    const size = place.offsetWidth
    const center = { x: place.offsetLeft + size / 2, y: place.offsetTop + size / 2 }

    // When the section arrives the letters fall from the top: they are the ones from my face
    const top = canvas.getBoundingClientRect().top
    const rain = 1 - limit(((window.innerHeight - top) / window.innerHeight) * 1.05)

    // At the end I look straight ahead and the relief is softer, to see my face well
    const face = isLast ? ease(chapter.mix) : 0
    const target = {
      x: mouse ? mouse.y * -0.22 : 0,
      y: Math.sin(seconds * 0.6) * 0.3 + (mouse ? mouse.x * 0.35 : 0),
    }
    turn.x += (target.x * (1 - face) - turn.x) * 0.07
    turn.y += (target.y * (1 - face) - turn.y) * 0.07

    context.clearRect(0, 0, canvas.width, canvas.height)

    letters.forEach((letter, index) => {
      const start = shapes[chapter.from][index]
      const end = shapes[chapter.to][index]
      // Each letter leaves at its own time
      const k = ease((chapter.mix - letter.delay * 0.32 - (0.5 + end.y) * 0.12) / 0.56)
      const light = start.light + (end.light - start.light) * k
      const now = k > 0.5 ? end : start

      const point = travel(start, end, k, letter)
      // The bright parts come forward, and that makes the drawing 3D
      point.z += now.dust ? letter.depth * 0.8 : (light - 0.45) * (0.2 - face * 0.15)
      if (now.dust) {
        point.x += Math.sin(seconds * 0.3 + letter.delay * 9) * 0.03
        point.y += Math.cos(seconds * 0.24 + letter.turn * 9) * 0.03
      }

      const seen = rotate(point, turn.x, turn.y)
      const x = center.x + seen.x * size
      const drop = limit(rain + (letter.delay - 0.5) * 0.25 * (rain > 0 ? 1 : 0)) ** 1.6
      const y = center.y + seen.y * size - drop * size * (1.1 + letter.turn)

      const width =
        (start.size + (end.size - start.size) * k) * size * seen.scale * 1.42 * sharpness
      // My photo covers the face, so there the letters disappear. In the hair they stay
      const isHair = ease((0.85 * (end.x + 0.5) - 0.35 * end.y - 0.36) / 0.22)
      const hidden = end.dust ? 0 : chapter.photo * (1 - isHair)

      context.globalAlpha = limit((0.1 + light * 0.95) * (1 - hidden) * (1 - rain * 0.65))
      context.drawImage(
        stamps.sheet,
        stamps.letters.get(now.letter) * stamps.size,
        now.pink ? stamps.size : 0,
        stamps.size,
        stamps.size,
        x * sharpness - width / 2,
        y * sharpness - width / 2,
        width,
        width,
      )
    })
  }

  // getProgress is a function, so we always read the latest scroll
  function start(canvas, place, photo, getProgress) {
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    stop()

    function loop(now) {
      if (!quiet) frame = requestAnimationFrame(loop)

      // Nothing to do when the section is out of the screen
      const { top, bottom } = canvas.getBoundingClientRect()
      if (!quiet && (bottom < 0 || top > window.innerHeight)) return

      if (canvas.offsetWidth !== width || canvas.offsetHeight !== height) {
        width = canvas.offsetWidth
        height = canvas.offsetHeight
        prepare(canvas, photo)
      }

      // People who prefer less motion get one still drawing: the end of the journey
      draw(canvas, place, quiet ? 1 : getProgress(), quiet ? 0 : now / 1000)
    }

    loop(performance.now())
  }

  function stop() {
    cancelAnimationFrame(frame)
  }

  // Position of the mouse in the window, from -1 to 1
  function onPointerMove(event) {
    if (event.pointerType === 'touch') return
    mouse = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
    }
  }

  if (getCurrentInstance()) {
    onBeforeUnmount(stop)
  }

  return { start, stop, onPointerMove }
}
