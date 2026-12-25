import { describe, it, expect } from 'vitest'
import { getProgress } from '../useScrollProgress'

// A scene of 1500px with a stage of 500px leaves 1000px to scroll
describe('getProgress', () => {
  it('is 0 before the scene arrives', () => {
    expect(getProgress(300, 1500, 500)).toBe(0)
  })

  it('is 0.5 in the middle of the scene', () => {
    expect(getProgress(-500, 1500, 500)).toBe(0.5)
  })

  it('is 1 when the scene has finished', () => {
    expect(getProgress(-2000, 1500, 500)).toBe(1)
  })

  it('is always 0 when there is nothing to scroll', () => {
    expect(getProgress(-300, 500, 500)).toBe(0)
  })
})
