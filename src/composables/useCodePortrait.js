import { portraitCode } from '@/data/portraitCode'

// The photo is divided into a grid, and each cell gets one letter
export const COLUMNS = 120
export const ROWS = 90

// Cells darker than this stay empty
const DARKEST = 0.12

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

// Step 2: give each cell the next letter of the code, without the spaces
export function addLetters(cells, code) {
  const letters = code.replaceAll(' ', '')

  return cells.map((cell, index) => ({ ...cell, letter: letters[index % letters.length] }))
}

// Draws a photo with the letters of my code
export function useCodePortrait() {
  // The browser shrinks the photo to one pixel per cell, and we read those pixels
  function readPhoto(image) {
    const small = document.createElement('canvas')
    small.width = COLUMNS
    small.height = ROWS

    const context = small.getContext('2d')
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, COLUMNS, ROWS)

    const { data } = context.getImageData(0, 0, COLUMNS, ROWS)
    return addLetters(readCells(data, COLUMNS, ROWS), portraitCode)
  }

  function draw(canvas, cells) {
    const context = canvas.getContext('2d')
    const cellWidth = canvas.width / COLUMNS
    const cellHeight = canvas.height / ROWS

    context.clearRect(0, 0, canvas.width, canvas.height)
    context.font = `700 ${cellHeight * 1.1}px 'JetBrains Mono', monospace`
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillStyle = '#ffffff'

    cells.forEach((cell) => {
      // A bright cell gets a solid letter and a dark cell a transparent one
      context.globalAlpha = Math.min(1, cell.light * 1.6)
      context.fillText(cell.letter, (cell.column + 0.5) * cellWidth, (cell.row + 0.5) * cellHeight)
    })
  }

  return { readPhoto, draw }
}
