import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import CinemaSection from '../CinemaSection.vue'

function mountCinema() {
  return mount(CinemaSection, {
    global: {
      plugins: [createPinia()],
    },
  })
}

describe('CinemaSection', () => {
  it('shows every scene of the film plus the ending', () => {
    const wrapper = mountCinema()

    expect(wrapper.findAll('.scene')).toHaveLength(6)
    expect(wrapper.find('.scene--final').text()).toContain('Full Stack Developer')
  })

  it('starts with the curtain closed', () => {
    const wrapper = mountCinema()

    expect(wrapper.find('.room--playing').exists()).toBe(false)
    expect(wrapper.find('.ticket').attributes('aria-pressed')).toBe('false')
  })

  it('plays and stops the film with the ticket', async () => {
    const wrapper = mountCinema()
    const ticket = wrapper.find('.ticket')

    await ticket.trigger('click')

    expect(wrapper.find('.room--playing').exists()).toBe(true)
    expect(ticket.attributes('aria-pressed')).toBe('true')
    expect(ticket.text()).toContain('Parar')

    await ticket.trigger('click')

    expect(wrapper.find('.room--playing').exists()).toBe(false)
  })
})
