import { onBeforeUnmount, getCurrentInstance } from 'vue'
import { portraitCode, shopPrices } from '@/data/portraitCode'

// The photo is divided into a grid, and each cell gets one letter
export const COLUMNS = 120
export const ROWS = 90

// Cells darker than this stay empty
const DARKEST = 0.12

// Seconds that a letter needs to fall
const FALL_TIME = 1.1

// The canvas is taller than the photo, so the letters have space to fall
const CANVAS_HEIGHT = 1.6

// Keeps a number between 0 and 1
const limit = (number) => Math.min(1, Math.max(0, number))

// Step 1: turn the pixels of the photo into a list of cells with their brightness.
// A pixel is 4 numbers in a row: red, green, blue and alpha (how solid it is).
export function readCells(pixels, columns, rows) {
  const cells = []

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = (row * columns + column) * 4
      // The photo is in black and white, so red, green and blue are the same number
      const light = (pixels[index] / 255) * (pixels[index + 3] / 255)

      if (light > DARKEST) cells.push({ column, row, light })
    }
  }

  return cells
}

// Step 2: give each cell the next letter of the code, without the spaces.
// The words that start with @ (like @Test) go in pink.
export function addLetters(cells, code) {
  const letters = code
    .split(' ')
    .flatMap((word) => [...word].map((letter) => ({ letter, pink: word.startsWith('@') })))

  return cells.map((cell, index) => ({ ...cell, ...letters[index % letters.length] }))
}

// Step 3: how far a letter is from its place, some seconds after the start.
// arrived goes from 0 (just appeared) to 1 (in its place).
export function fall(cell, seconds) {
  // The letters at the bottom start first, and delay makes each one different
  const start = (1 - cell.row / ROWS) * 0.6 + cell.delay * 0.7
  const arrived = limit((seconds - start) / FALL_TIME)
  // Fast at the beginning and slow at the end
  const left = (1 - arrived) ** 4

  return { arrived, up: left * 0.6 }
}

// Step 4: how far a letter has fallen when we scroll. progress goes from 0 to 1
export function leap(cell, progress) {
  // First my face turns into code (0 to 0.3), and then the letters start to fall
  const start = 0.3 + (1 - cell.row / ROWS) * 0.14 + cell.delay * 0.24
  const fallen = limit((progress - start) / 0.3)

  // Slow at the beginning and faster and faster, like a real fall
  return { fallen, down: fallen ** 3 * CANVAS_HEIGHT }
}

// The position of the mouse goes from 0 to 1 when it is over the portrait
export function isOver(mouse) {
  return mouse !== null && mouse.x > 0 && mouse.x < 1 && mouse.y > 0 && mouse.y < 1
}

// Moves a point away from the mouse. The closer it is, the more it moves
export function pushAway(point, mouse, radius) {
  const x = point.x - mouse.x
  const y = point.y - mouse.y
  const distance = Math.hypot(x, y)
  if (distance === 0 || distance > radius) return point

  const force = (1 - distance / radius) * radius * 0.1
  return { x: point.x + (x / distance) * force, y: point.y + (y / distance) * force }
}

// Draws a photo with the letters of my code, and keeps them moving
export function useCodePortrait() {
  let frame = 0
  let stamps = null
  let mouse = null
  let lens = { x: 0, y: 0 }

  // The browser shrinks the photo to one pixel per cell, and we read those pixels
  function readPhoto(image) {
    const small = document.createElement('canvas')
    small.width = COLUMNS
    small.height = ROWS

    const context = small.getContext('2d')
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, COLUMNS, ROWS)

    const { data } = context.getImageData(0, 0, COLUMNS, ROWS)
    const prices = shopPrices.replaceAll(' ', '')

    return addLetters(readCells(data, COLUMNS, ROWS), portraitCode).map((cell, index) => ({
      ...cell,
      price: prices[index % prices.length],
      delay: Math.random(),
      // Some letters at the back of my head come loose and fly away
      loose: cell.column > COLUMNS * 0.52 && Math.random() < 0.15,
    }))
  }

  // Writing text is slow, so we write each letter once (white and pink)
  // and then we use it many times, like a rubber stamp
  function makeStamps(canvas) {
    const letters = [...new Set(portraitCode + shopPrices)]
    const size = Math.ceil((canvas.width / ROWS) * 1.4)
    const sheet = document.createElement('canvas')
    sheet.width = size * letters.length
    sheet.height = size * 2

    const context = sheet.getContext('2d')
    const styles = getComputedStyle(canvas)
    context.font = `700 ${size * 0.8}px 'JetBrains Mono', monospace`
    context.textAlign = 'center'
    context.textBaseline = 'middle'

    const colors = [
      styles.getPropertyValue('--color-ink'),
      styles.getPropertyValue('--color-accent'),
    ]
    colors.forEach((color, line) => {
      context.fillStyle = color
      letters.forEach((letter, index) =>
        context.fillText(letter, (index + 0.5) * size, (line + 0.5) * size),
      )
    })

    return { sheet, size, letters: new Map(letters.map((letter, index) => [letter, index])) }
  }

  // Makes the canvas as sharp as the screen
  function resize(canvas) {
    const sharpness = Math.min(window.devicePixelRatio || 1, 2)
    const size = Math.round(canvas.offsetWidth * sharpness)
    if (canvas.width === size && stamps) return

    canvas.width = size
    canvas.height = Math.round(size * CANVAS_HEIGHT)
    stamps = makeStamps(canvas)
  }

  function draw(canvas, cells, seconds, progress) {
    const context = canvas.getContext('2d')
    const size = canvas.width
    const radius = size * 0.15
    const center = { x: lens.x * size, y: lens.y * size }

    function stamp(letter, pink, x, y, alpha) {
      context.globalAlpha = limit(alpha)
      context.drawImage(
        stamps.sheet,
        stamps.letters.get(letter) * stamps.size,
        pink ? stamps.size : 0,
        stamps.size,
        stamps.size,
        x - stamps.size / 2,
        y - stamps.size / 2,
        stamps.size,
        stamps.size,
      )
    }

    context.clearRect(0, 0, canvas.width, canvas.height)

    cells.forEach((cell) => {
      const { arrived, up } = fall(cell, seconds)
      const { fallen, down } = leap(cell, progress)
      if (arrived === 0 || fallen === 1) return

      const home = {
        x: ((cell.column + 0.5) / COLUMNS) * size,
        y: ((cell.row + 0.5) / ROWS - up + down) * size,
      }
      const place = pushAway(home, center, radius)
      const isMoving = arrived < 0.8 || fallen > 0.05
      const letter = isMoving ? cell.price : cell.letter
      const alpha = cell.light * 1.6 * arrived
      stamp(letter, cell.pink, place.x, place.y, alpha)

      if (cell.loose && arrived === 1 && progress === 0) {
        // flight goes from 0 to 1 again and again
        const flight = (seconds * 0.08 + cell.delay) % 1
        const x = home.x + flight ** 2 * size * 0.3
        const y = home.y - flight * size * 0.08
        stamp(cell.price, cell.pink, x, y, alpha * (1 - flight))
      }
    })
  }

  // The lens follows the mouse. When the mouse is far (or on phones), it walks over my face
  function moveLens(element, seconds, progress) {
    const target = isOver(mouse)
      ? mouse
      : {
          x: 0.27 + 0.13 * Math.sin(seconds * 0.55),
          y: 0.5 + 0.17 * Math.sin(seconds * 0.83),
        }
    lens.x += (target.x - lens.x) * 0.16
    lens.y += (target.y - lens.y) * 0.16
    element.style.setProperty('--lens-x', `${lens.x * 100}%`)
    element.style.setProperty('--lens-y', `${lens.y * 100}%`)
    // When we scroll, the lens grows until all my face is code
    element.style.setProperty('--lens-size', `${15 + limit(progress / 0.3) ** 2 * 285}cqw`)
  }

  function onPointerMove(event, element) {
    if (event.pointerType === 'touch') return
    const box = element.getBoundingClientRect()
    mouse = {
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
    }
  }

  // getProgress is a function, so we always read the latest scroll
  function start(element, canvas, cells, getProgress) {
    const beginning = performance.now()
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    stop()

    // People who prefer less motion get one still drawing, without the lens
    if (quiet) {
      resize(canvas)
      lens = { x: -1, y: -1 }
      draw(canvas, cells, 10, 0)
      return
    }

    function loop(now) {
      frame = requestAnimationFrame(loop)
      // Nothing to do when the portrait is out of the screen
      if (element.getBoundingClientRect().bottom < 0) return

      const seconds = (now - beginning) / 1000
      resize(canvas)
      moveLens(element, seconds, getProgress())
      draw(canvas, cells, seconds, getProgress())
    }

    frame = requestAnimationFrame(loop)
  }

  function stop() {
    cancelAnimationFrame(frame)
  }

  if (getCurrentInstance()) {
    onBeforeUnmount(stop)
  }

  return { readPhoto, start, stop, onPointerMove }
}
