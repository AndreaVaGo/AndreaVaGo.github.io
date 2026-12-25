import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ContactSection from '../ContactSection.vue'

describe('ContactSection', () => {
  const mountContact = () => {
    setActivePinia(createPinia())
    return mount(ContactSection)
  }

  it('splits the title in letters but keeps the whole text for screen readers', () => {
    const title = mountContact().find('h2')

    expect(title.attributes('aria-label')).toBe('¿Hablamos?')
    expect(title.findAll('[data-letter]')).toHaveLength(10)
  })

  it('links to my LinkedIn and my GitHub', () => {
    const links = mountContact()
      .findAll('a')
      .map((link) => link.attributes('href'))

    expect(links).toEqual([
      'https://www.linkedin.com/in/andrea-vallina-gonzalez/',
      'https://github.com/AndreaVaGo',
    ])
  })
})
