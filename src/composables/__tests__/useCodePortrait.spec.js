import { describe, it, expect } from 'vitest'
import { readCells, addLetters, fall, leap, isOver, pushAway } from '../useCodePortrait'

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

  it('paints the annotations in pink', () => {
    const pinks = addLetters(cells, '@A b').map((cell) => cell.pink)

    expect(pinks).toEqual([true, true, false])
  })

  it('starts the code again when there are more cells than letters', () => {
    const letters = addLetters(cells, 'ab').map((cell) => cell.letter)

    expect(letters).toEqual(['a', 'b', 'a'])
  })
})

describe('fall', () => {
  const cell = { row: 45, delay: 0.5 }

  it('starts above its place', () => {
    const { arrived, up } = fall(cell, 0)

    expect(arrived).toBe(0)
    expect(up).toBeGreaterThan(0)
  })

  it('ends exactly in its place', () => {
    expect(fall(cell, 10)).toEqual({ arrived: 1, up: 0 })
  })
})

describe('leap', () => {
  const cell = { row: 45, delay: 0.5 }

  it('keeps the letters in their place at the beginning', () => {
    expect(leap(cell, 0)).toEqual({ fallen: 0, down: 0 })
  })

  it('has dropped every letter at the end', () => {
    // The last one to fall: at the top and with the longest delay
    expect(leap({ row: 0, delay: 1 }, 1).fallen).toBe(1)
  })
})

describe('isOver', () => {
  it('knows if the mouse is over the portrait', () => {
    expect(isOver({ x: 0.5, y: 0.5 })).toBe(true)
    expect(isOver({ x: -0.2, y: 0.5 })).toBe(false)
  })

  it('works when there is no mouse', () => {
    expect(isOver(null)).toBe(false)
  })
})

describe('pushAway', () => {
  const mouse = { x: 0, y: 0 }

  it('moves a close letter away from the mouse', () => {
    expect(pushAway({ x: 10, y: 0 }, mouse, 100).x).toBeGreaterThan(10)
  })

  it('leaves the far letters alone', () => {
    expect(pushAway({ x: 200, y: 0 }, mouse, 100)).toEqual({ x: 200, y: 0 })
  })
})
