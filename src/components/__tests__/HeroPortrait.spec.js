import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroPortrait from '../HeroPortrait.vue'

describe('HeroPortrait', () => {
  it('shows the photo with its alternative text', () => {
    const wrapper = mount(HeroPortrait, { props: { alt: 'Andrea in profile' } })

    expect(wrapper.find('img').attributes('alt')).toBe('Andrea in profile')
  })
})
