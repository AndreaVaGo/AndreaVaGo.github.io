import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillsDock from '../SkillsDock.vue'

const groups = [
  [
    { id: 'vue', text: 'Vue', color: '#2f8f6a', used: true },
    { id: 'css', text: 'CSS', color: '#1572b6' },
  ],
  [{ id: 'java', text: 'Java', color: '#e76f00', used: true }],
]

const tips = { vue: 'Vue 3', css: 'CSS', java: 'Java 21' }

function mountDock() {
  return mount(SkillsDock, {
    props: { groups, tips, label: 'Bootcamp technologies', usedNote: 'in my final project' },
  })
}

describe('SkillsDock', () => {
  it('shows one icon per skill and a separator between groups', () => {
    const wrapper = mountDock()

    expect(wrapper.findAll('.dock__icon')).toHaveLength(3)
    expect(wrapper.findAll('.dock__separator')).toHaveLength(1)
  })

  it('marks the skills used in the final project', () => {
    const wrapper = mountDock()

    expect(wrapper.findAll('.dock__icon--used')).toHaveLength(2)
  })

  it('gives each icon an accessible name with its tooltip', () => {
    const wrapper = mountDock()
    const icons = wrapper.findAll('.dock__icon')

    expect(icons[0].attributes('aria-label')).toBe('Vue 3 · in my final project')
    expect(icons[1].attributes('aria-label')).toBe('CSS')
  })
})
