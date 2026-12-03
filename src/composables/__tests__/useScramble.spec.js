import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { scramble, useScramble } from '../useScramble'

describe('scramble', () => {
  it('keeps the revealed letters and the spaces', () => {
    const result = scramble('ana gil', 2)

    expect(result).toHaveLength(7)
    expect(result.slice(0, 2)).toBe('an')
    expect(result[3]).toBe(' ')
  })

  it('returns the real text when every letter is revealed', () => {
    expect(scramble('andrea', 6)).toBe('andrea')
  })
})

describe('useScramble', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts with symbols and ends with the real text', async () => {
    const { text, start } = useScramble('andrea', { duration: 300, interval: 50 })

    expect(text.value).not.toBe('andrea')

    const finished = start()
    await vi.advanceTimersByTimeAsync(300)
    await finished

    expect(text.value).toBe('andrea')
  })
})
