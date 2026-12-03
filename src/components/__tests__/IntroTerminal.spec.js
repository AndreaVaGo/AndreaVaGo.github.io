import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import IntroTerminal from '../IntroTerminal.vue'

describe('IntroTerminal', () => {
  let wrapper

  beforeEach(() => {
    vi.useFakeTimers()
    wrapper = mount(IntroTerminal)
  })

  afterEach(() => {
    wrapper.unmount()
    vi.useRealTimers()
  })

  it('shows the terminal command', () => {
    expect(wrapper.text()).toContain('npm run andrea')
  })

  it('emits done when the animation ends', async () => {
    await vi.advanceTimersByTimeAsync(4000)

    expect(wrapper.emitted('done')).toHaveLength(1)
  })

  it('can be skipped by pressing a key', () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))

    expect(wrapper.emitted('done')).toHaveLength(1)
  })
})
