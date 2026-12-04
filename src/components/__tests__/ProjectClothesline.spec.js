import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectClothesline from '../ProjectClothesline.vue'

const items = [
  { name: 'One', image: '/one.png', imageAlt: 'Screenshot one' },
  { name: 'Two', image: '/two.png', imageAlt: 'Screenshot two' },
  { name: 'Three', image: '/three.png', imageAlt: 'Screenshot three' },
]

function mountLine(modelValue = 0) {
  return mount(ProjectClothesline, { props: { items, modelValue, label: 'Photos' } })
}

describe('ProjectClothesline', () => {
  it('hangs one photo per project with its screenshot and name', () => {
    const wrapper = mountLine()
    const photos = wrapper.findAll('.photo')

    expect(photos).toHaveLength(3)
    expect(photos[1].find('img').attributes('alt')).toBe('Screenshot two')
    expect(photos[1].text()).toContain('Two')
  })

  it('marks the photo that is taken down', () => {
    const wrapper = mountLine(2)
    const buttons = wrapper.findAll('.photo__card')

    expect(wrapper.findAll('.photo')[2].classes()).toContain('photo--down')
    expect(buttons[2].attributes('aria-pressed')).toBe('true')
    expect(buttons[0].attributes('aria-pressed')).toBe('false')
  })

  it('asks to take down the clicked photo', async () => {
    const wrapper = mountLine(0)

    await wrapper.findAll('.photo__card')[1].trigger('click')

    expect(wrapper.emitted('update:modelValue')[0]).toEqual([1])
  })
})
