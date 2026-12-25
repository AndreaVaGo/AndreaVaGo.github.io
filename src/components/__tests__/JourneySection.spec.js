import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import JourneySection from '../JourneySection.vue'
import { journey } from '@/data/journey'

describe('JourneySection', () => {
  const mountJourney = () => mount(JourneySection, { global: { plugins: [createPinia()] } })

  it('has one text for each drawing', () => {
    expect(mountJourney().findAll('.chapter')).toHaveLength(journey.length)
  })

  it('starts at the shop, in 2006', () => {
    const wrapper = mountJourney()

    expect(wrapper.find('.journey__year').text()).toBe('2006')
    expect(wrapper.find('.chapter--current').text()).toContain('Chill Out')
  })
})
