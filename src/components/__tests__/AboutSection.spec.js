import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import AboutSection from '../AboutSection.vue'
import { useLanguageStore } from '@/stores/language'

describe('AboutSection', () => {
  function mountAbout() {
    const pinia = createPinia()
    setActivePinia(pinia)
    return mount(AboutSection, { global: { plugins: [pinia] } })
  }

  it('keeps the whole sentence readable, with its spaces', () => {
    const wrapper = mountAbout()

    expect(wrapper.find('h2').text()).toBe(useLanguageStore().texts.about.statement)
  })

  it('gives each word its turn to light up', () => {
    const words = mountAbout().findAll('.about__word')

    expect(words[0].attributes('style')).toContain('--index: 0')
    expect(words[1].attributes('style')).toContain('--index: 1')
  })
})
