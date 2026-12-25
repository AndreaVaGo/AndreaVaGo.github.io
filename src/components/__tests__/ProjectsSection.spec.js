import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import ProjectsSection from '../ProjectsSection.vue'

describe('ProjectsSection', () => {
  let wrapper

  // With reduced motion the buttons change the project without the scroll
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    wrapper = mount(ProjectsSection, { global: { plugins: [createPinia()] } })
  })

  afterEach(() => {
    wrapper.unmount()
    vi.unstubAllGlobals()
  })

  it('starts with my final project', () => {
    expect(wrapper.find('.card--current h3').text()).toBe('Acompáñame')
  })

  it('shows the project of the button you click', async () => {
    const goxu = wrapper.findAll('.projects__button')[1]

    await goxu.trigger('click')

    expect(goxu.attributes('aria-pressed')).toBe('true')
    expect(wrapper.find('.card--current h3').text()).toBe('Goxu')
  })

  it('has one screenshot with alternative text per project', () => {
    const texts = wrapper.findAll('.laptop__shot').map((shot) => shot.attributes('alt'))

    expect(texts).toHaveLength(3)
    expect(texts.every(Boolean)).toBe(true)
  })
})
