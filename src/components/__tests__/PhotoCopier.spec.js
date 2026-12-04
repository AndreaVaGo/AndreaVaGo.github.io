import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import PhotoCopier from '../PhotoCopier.vue'

const texts = {
  label: 'Photocopier',
  slip: 'linkedin.com/in/test',
  button: 'Copy my LinkedIn',
  idle: 'READY',
  copying: 'COPYING…',
  copied: 'COPIED!',
  error: 'COPY BY HAND',
  hint: 'Press the button',
}

function mountCopier() {
  return mount(PhotoCopier, {
    props: { value: 'https://www.linkedin.com/in/test/', texts, duration: 1000 },
  })
}

describe('PhotoCopier', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('starts ready', () => {
    const wrapper = mountCopier()

    expect(wrapper.find('[role="status"]').text()).toBe('READY')
  })

  it('copies the value to the clipboard and says so', async () => {
    const writeText = vi.fn().mockResolvedValue()
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const wrapper = mountCopier()

    await wrapper.find('button').trigger('click')
    expect(wrapper.find('[role="status"]').text()).toBe('COPYING…')

    await flushPromises()
    await vi.advanceTimersByTimeAsync(1000)

    expect(writeText).toHaveBeenCalledWith('https://www.linkedin.com/in/test/')
    expect(wrapper.find('[role="status"]').text()).toBe('COPIED!')
  })

  it('asks to copy by hand when the clipboard fails', async () => {
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    })
    const wrapper = mountCopier()

    await wrapper.find('button').trigger('click')
    await flushPromises()
    await vi.advanceTimersByTimeAsync(1000)

    expect(wrapper.find('[role="status"]').text()).toBe('COPY BY HAND')
  })
})
