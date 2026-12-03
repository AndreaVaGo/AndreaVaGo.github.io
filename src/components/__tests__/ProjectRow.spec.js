import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectRow from '../ProjectRow.vue'

const testProject = {
  name: 'Test Project',
  kind: 'Team project',
  meta: 'Vue · Vite',
  year: '2026',
  image: '/images/projects/test.png',
  imageAlt: 'Screenshot of Test Project',
  badges: [
    { type: 'live', label: 'Live' },
    { type: 'team', label: 'Team project' },
  ],
  description: 'A project made for testing.',
  stack: ['Vue', 'Vite'],
  links: [{ label: 'Code', url: 'https://github.com/AndreaVaGo/test-project' }],
}

function mountRow(props = {}) {
  return mount(ProjectRow, {
    props: { project: testProject, number: '01', ...props },
  })
}

describe('ProjectRow', () => {
  it('shows the project name inside the heading', () => {
    const wrapper = mountRow()

    expect(wrapper.find('h3').text()).toContain('Test Project')
  })

  it('starts closed', () => {
    const wrapper = mountRow()

    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.project__panel').isVisible()).toBe(false)
  })

  it('asks to open when the row is clicked', async () => {
    const wrapper = mountRow()

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('toggle')).toHaveLength(1)
  })

  it('shows the badges and stack when open', () => {
    const wrapper = mountRow({ open: true })

    expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('.project__badge')[0].classes()).toContain('project__badge--live')
    expect(wrapper.findAll('.project__tech')).toHaveLength(2)
  })

  it('highlights the project that is in front of the fan', () => {
    const wrapper = mountRow({ active: true })

    expect(wrapper.find('.project--active').exists()).toBe(true)
  })

  it('opens links in a new tab safely', () => {
    const wrapper = mountRow({ open: true })
    const link = wrapper.find('a')

    expect(link.attributes('href')).toBe('https://github.com/AndreaVaGo/test-project')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
  })
})
