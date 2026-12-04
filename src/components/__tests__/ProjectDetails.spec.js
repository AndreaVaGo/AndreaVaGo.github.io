import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectDetails from '../ProjectDetails.vue'

const project = {
  name: 'Test Project',
  kind: 'Team project',
  year: '2026',
  badges: [
    { type: 'live', label: 'Live' },
    { type: 'team', label: 'Team project' },
  ],
  description: 'A project made for testing.',
  stack: ['Vue', 'Vite'],
  links: [{ label: 'Code', url: 'https://github.com/AndreaVaGo/test-project' }],
}

function mountDetails() {
  return mount(ProjectDetails, { props: { project } })
}

describe('ProjectDetails', () => {
  it('shows the project name as a heading', () => {
    const wrapper = mountDetails()

    expect(wrapper.find('h3').text()).toBe('Test Project')
  })

  it('shows one badge per item with its type class', () => {
    const wrapper = mountDetails()
    const badges = wrapper.findAll('.details__badge')

    expect(badges).toHaveLength(2)
    expect(badges[0].classes()).toContain('details__badge--live')
  })

  it('shows one item per technology', () => {
    const wrapper = mountDetails()

    expect(wrapper.findAll('.details__tech')).toHaveLength(2)
  })

  it('opens links in a new tab safely', () => {
    const wrapper = mountDetails()
    const link = wrapper.find('a')

    expect(link.attributes('href')).toBe('https://github.com/AndreaVaGo/test-project')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
  })
})
