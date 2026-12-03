import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FloatingTile from '../FloatingTile.vue'

describe('FloatingTile', () => {
  it('shows the label and the chip text', () => {
    const wrapper = mount(FloatingTile, {
      props: { label: 'Java', chip: 'Java 21 · backend' },
    })

    expect(wrapper.text()).toContain('Java')
    expect(wrapper.find('.tile__chip').text()).toBe('Java 21 · backend')
  })

  it('has an accessible name with the label and the chip', () => {
    const wrapper = mount(FloatingTile, {
      props: { label: 'Vue', chip: 'Vue 3 · interfaces' },
    })

    expect(wrapper.attributes('aria-label')).toBe('Vue: Vue 3 · interfaces')
  })

  it('opens the chip to the left when asked', () => {
    const wrapper = mount(FloatingTile, {
      props: { label: 'SQL', chip: 'MySQL', chipSide: 'left' },
    })

    expect(wrapper.find('.tile__chip--left').exists()).toBe(true)
  })
})
