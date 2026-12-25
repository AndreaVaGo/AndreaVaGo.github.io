import { describe, it, expect } from 'vitest'
import { limit, ease } from '../numbers'

describe('limit', () => {
  it('keeps the number between 0 and 1', () => {
    expect([limit(-3), limit(0.4), limit(7)]).toEqual([0, 0.4, 1])
  })
})

describe('ease', () => {
  it('goes from 0 to 1 and passes through the middle', () => {
    expect([ease(0), ease(0.5), ease(1)]).toEqual([0, 0.5, 1])
  })

  it('starts slower than a straight line', () => {
    expect(ease(0.1)).toBeLessThan(0.1)
  })
})
