import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FanCarousel from '../FanCarousel.vue'

const items = [
  { name: 'One', kind: 'A', image: '/one.png', imageAlt: 'Screenshot one' },
  { name: 'Two', kind: 'B', image: '/two.png', imageAlt: 'Screenshot two' },
  { name: 'Three', kind: 'C', image: '/three.png', imageAlt: 'Screenshot three' },
]

const texts = {
  label: 'Screenshots',
  prev: 'Previous',
  next: 'Next',
  slide: 'Project {n} of {total}',
  hint: 'Drag me',
}

function mountFan(active = 0) {
  return mount(FanCarousel, { props: { items, texts, active } })
}

describe('FanCarousel', () => {
  it('shows one card per item with its screenshot', () => {
    const wrapper = mountFan()

    expect(wrapper.findAll('.fan__card')).toHaveLength(3)
    expect(wrapper.findAll('img')[1].attributes('alt')).toBe('Screenshot two')
  })

  it('puts the active card in front', () => {
    const wrapper = mountFan(1)
    const cards = wrapper.findAll('.fan__card')

    expect(cards[1].classes()).toContain('fan__card--active')
    expect(cards[1].attributes('aria-label')).toBe('Project 2 of 3')
  })

  it('goes to the next card with the arrow button', async () => {
    const wrapper = mountFan(0)

    await wrapper.find('[aria-label="Next"]').trigger('click')

    expect(wrapper.emitted('update:active')[0]).toEqual([1])
  })

  it('goes from the first card to the last one with the previous button', async () => {
    const wrapper = mountFan(0)

    await wrapper.find('[aria-label="Previous"]').trigger('click')

    expect(wrapper.emitted('update:active')[0]).toEqual([2])
  })

  it('moves with the keyboard arrows', async () => {
    const wrapper = mountFan(1)

    await wrapper.find('.fan').trigger('keydown', { key: 'ArrowRight' })

    expect(wrapper.emitted('update:active')[0]).toEqual([2])
  })
})
