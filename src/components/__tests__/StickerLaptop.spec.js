import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StickerLaptop from '../StickerLaptop.vue'

const stickers = [
  { id: 'vue', text: 'Vue', color: '#42b883', shape: 'hex', x: 10, y: 20, rotate: -8, size: 110, used: true },
  { id: 'css', text: 'CSS', color: '#1572b6', shape: 'circle', x: 40, y: 50, rotate: 8, size: 96 },
]

const tips = { vue: 'Vue 3', css: 'CSS and Sass' }

function mountLaptop() {
  return mount(StickerLaptop, {
    props: {
      stickers,
      tips,
      label: 'Laptop stickers',
      usedNote: 'in my final project',
      moveHint: 'move it with the arrow keys',
      resetLabel: 'Put the stickers back',
    },
  })
}

describe('StickerLaptop', () => {
  it('shows one sticker per technology', () => {
    const wrapper = mountLaptop()

    expect(wrapper.findAll('.sticker')).toHaveLength(2)
  })

  it('gives each sticker an accessible name with its tip', () => {
    const wrapper = mountLaptop()
    const buttons = wrapper.findAll('.sticker__button')

    expect(buttons[0].attributes('aria-label')).toBe(
      'Vue 3 · in my final project. move it with the arrow keys',
    )
    expect(buttons[1].attributes('aria-label')).toBe('CSS and Sass. move it with the arrow keys')
  })

  it('puts a star on the stickers used in the final project', () => {
    const wrapper = mountLaptop()

    expect(wrapper.findAll('.sticker__star')).toHaveLength(1)
  })

  it('moves a sticker with the arrow keys', async () => {
    const wrapper = mountLaptop()
    const sticker = wrapper.find('.sticker')

    await wrapper.find('.sticker__button').trigger('keydown', { key: 'ArrowRight' })

    expect(sticker.attributes('style')).toContain('left: 12%')
  })

  it('puts the stickers back with the reset button', async () => {
    const wrapper = mountLaptop()

    await wrapper.find('.sticker__button').trigger('keydown', { key: 'ArrowDown' })
    await wrapper.find('.laptop__reset').trigger('click')

    expect(wrapper.find('.sticker').attributes('style')).toContain('top: 20%')
  })
})
