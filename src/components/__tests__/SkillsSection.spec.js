import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import SkillsSection from '../SkillsSection.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

describe('SkillsSection', () => {
  const mountSkills = () => {
    setActivePinia(createPinia())
    return mount(SkillsSection)
  }

  it('shows my tools in two rows', () => {
    const wrapper = mountSkills()

    expect(wrapper.findAll('.skills__row')).toHaveLength(2)
    expect(wrapper.text()).toContain('Spring Boot')
    expect(wrapper.text()).toContain('IA con Claude')
  })

  it('shows my three certificates', () => {
    expect(mountSkills().findAll('.skills__certificate')).toHaveLength(3)
  })

  it('has the same number of tools in both languages', () => {
    const count = (texts) => texts.skills.rows.map((row) => row.length)

    expect(count(en)).toEqual(count(es))
  })
})
