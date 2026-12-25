import { describe, it, expect } from 'vitest'
import { getCloseness, getWave, getWeight } from '../useHeavyLetters'

describe('getCloseness', () => {
  it('is 1 under the mouse and almost 0 far away', () => {
    expect(getCloseness(0, 100)).toBe(1)
    expect(getCloseness(400, 100)).toBeCloseTo(0)
  })

  it('is the same on both sides of the mouse', () => {
    expect(getCloseness(-50, 100)).toBe(getCloseness(50, 100))
  })
})

describe('getWave', () => {
  it('always stays between 0 and 1', () => {
    const wave = Array.from({ length: 50 }, (_, index) => getWave(index / 5, index))

    expect(Math.min(...wave)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...wave)).toBeLessThanOrEqual(1)
  })
})

describe('getWeight', () => {
  it('goes from light to heavy', () => {
    expect([getWeight(0), getWeight(0.5), getWeight(1)]).toEqual([300, 600, 900])
  })
})
