import { describe, it, expect } from 'vitest'
import { pointsBetween, useScratch } from '../useScratch'

describe('pointsBetween', () => {
  it('fills the gap between two far points', () => {
    const points = pointsBetween({ x: 0, y: 0 }, { x: 40, y: 0 }, 8)

    expect(points).toHaveLength(5)
    expect(points.at(-1)).toEqual({ x: 40, y: 0 })
  })

  it('returns at least the end point when both are the same', () => {
    expect(pointsBetween({ x: 5, y: 5 }, { x: 5, y: 5 })).toEqual([{ x: 5, y: 5 }])
  })
})

describe('useScratch', () => {
  it('reveals everything at once', () => {
    const { revealed, revealAll } = useScratch()

    revealAll()

    expect(revealed.value).toBe(true)
  })
})
