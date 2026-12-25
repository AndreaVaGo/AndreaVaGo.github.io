import { describe, it, expect } from 'vitest'
import { getChapter, getYear, readPoints, travel, rotate } from '../useLetterCloud'

describe('getChapter', () => {
  it('starts on the first chapter', () => {
    expect(getChapter(0, 7)).toMatchObject({ from: 0, to: 1, mix: 0, current: 0, photo: 0 })
  })

  it('ends on the last chapter, with my photo', () => {
    expect(getChapter(1, 7)).toMatchObject({ to: 6, mix: 1, current: 6, photo: 1 })
  })
})

describe('getYear', () => {
  it('runs from one year to the next one', () => {
    const years = [2006, 2018]

    expect(getYear(years, { from: 0, to: 1, mix: 0 })).toBe(2006)
    expect(getYear(years, { from: 0, to: 1, mix: 0.5 })).toBe(2012)
    expect(getYear(years, { from: 0, to: 1, mix: 1 })).toBe(2018)
  })
})

describe('readPoints', () => {
  it('only takes the painted pixels', () => {
    // A drawing of 2 x 2 pixels: only the first one is painted, in pink
    const pixels = [255, 95, 184, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255]
    const points = readPoints(pixels, 2, 1)

    expect(points.every((point) => point.x < 0 && point.y < 0)).toBe(true)
    expect(points[0]).toMatchObject({ light: 1, pink: true })
  })
})

describe('travel', () => {
  const start = { x: -0.3, y: 0.1 }
  const end = { x: 0.2, y: -0.4 }
  const letter = { turn: 0.5, depth: 0.5 }

  it('leaves from one object and arrives at the other', () => {
    const first = travel(start, end, 0, letter)
    const last = travel(start, end, 1, letter)

    expect(first.x).toBeCloseTo(start.x)
    expect(first.y).toBeCloseTo(start.y)
    expect(last.x).toBeCloseTo(end.x)
    expect(last.y).toBeCloseTo(end.y)
  })
})

describe('rotate', () => {
  it('leaves a flat point in its place without a turn', () => {
    expect(rotate({ x: 0.2, y: 0.1, z: 0 }, 0, 0)).toEqual({ x: 0.2, y: 0.1, scale: 1 })
  })

  it('makes the close points bigger', () => {
    expect(rotate({ x: 0, y: 0, z: 0.5 }, 0, 0).scale).toBeGreaterThan(1)
  })
})
