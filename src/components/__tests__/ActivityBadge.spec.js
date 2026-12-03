import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ActivityBadge from '../ActivityBadge.vue'

describe('ActivityBadge', () => {
  it('shows the label', () => {
    const wrapper = mount(ActivityBadge, { props: { label: 'Open to work' } })

    expect(wrapper.text()).toBe('Open to work')
  })

  it('has three pulsing rings hidden from screen readers', () => {
    const wrapper = mount(ActivityBadge, { props: { label: 'Open to work' } })

    expect(wrapper.findAll('.badge__ring')).toHaveLength(3)
    expect(wrapper.find('.badge__dot').attributes('aria-hidden')).toBe('true')
  })
})
