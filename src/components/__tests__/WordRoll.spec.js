import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import WordRoll from '../WordRoll.vue'

const words = ['apps', 'REST APIs', 'UIs']

describe('WordRoll', () => {
  it('renders one element per word', () => {
    const wrapper = mount(WordRoll, { props: { words } })

    expect(wrapper.findAll('.roll__word')).toHaveLength(3)
  })

  it('reserves the width of the longest word', () => {
    const wrapper = mount(WordRoll, { props: { words } })

    expect(wrapper.find('.roll__spacer').text()).toBe('REST APIs')
  })

  it('gives screen readers all the words at once', () => {
    const wrapper = mount(WordRoll, { props: { words } })

    expect(wrapper.find('.visually-hidden').text()).toBe('apps, REST APIs, UIs')
  })
})
