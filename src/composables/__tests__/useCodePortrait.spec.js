import { describe, it, expect } from 'vitest'
import { readCells, addLetters } from '../useCodePortrait'

const WHITE = [255, 255, 255, 255]
const BLACK = [0, 0, 0, 255]
const TRANSPARENT = [255, 255, 255, 0]

describe('readCells', () => {
  it('keeps the bright pixels with their position', () => {
    // Two columns and two rows: only the last pixel is white
    const pixels = [...BLACK, ...BLACK, ...BLACK, ...WHITE]

    expect(readCells(pixels, 2, 2)).toEqual([{ column: 1, row: 1, light: 1 }])
  })

  it('skips the transparent background of the photo', () => {
    expect(readCells(TRANSPARENT, 1, 1)).toEqual([])
  })
})

describe('addLetters', () => {
  const cells = [{ light: 1 }, { light: 1 }, { light: 1 }]

  it('writes the code in order, without spaces', () => {
    const letters = addLetters(cells, 'a b c').map((cell) => cell.letter)

    expect(letters).toEqual(['a', 'b', 'c'])
  })

  it('starts the code again when there are more cells than letters', () => {
    const letters = addLetters(cells, 'ab').map((cell) => cell.letter)

    expect(letters).toEqual(['a', 'b', 'a'])
  })
})
