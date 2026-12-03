import { describe, it, expect } from 'vitest'
import { clamp, useStickers } from '../useStickers'

const stickers = [
  { id: 'vue', x: 10, y: 20 },
  { id: 'java', x: 50, y: 50 },
]

describe('clamp', () => {
  it('keeps a value inside the limits', () => {
    expect(clamp(-5, 0, 92)).toBe(0)
    expect(clamp(40, 0, 92)).toBe(40)
    expect(clamp(120, 0, 92)).toBe(92)
  })
})

describe('useStickers', () => {
  it('starts with the positions from the data', () => {
    const { positions } = useStickers(stickers)

    expect(positions.vue).toEqual({ x: 10, y: 20 })
  })

  it('moves a sticker but never off the board', () => {
    const { positions, nudge } = useStickers(stickers)

    nudge('vue', 5, -50)

    expect(positions.vue).toEqual({ x: 15, y: 0 })
  })

  it('puts the last touched sticker on top', () => {
    const { layers, bringToFront } = useStickers(stickers)

    bringToFront('vue')

    expect(layers.vue).toBeGreaterThan(layers.java)
  })

  it('puts every sticker back in its place', () => {
    const { positions, moveTo, reset } = useStickers(stickers)

    moveTo('java', 80, 80)
    reset()

    expect(positions.java).toEqual({ x: 50, y: 50 })
  })
})
