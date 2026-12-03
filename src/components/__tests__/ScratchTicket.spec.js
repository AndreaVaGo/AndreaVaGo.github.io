import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ScratchTicket from '../ScratchTicket.vue'

const receipt = {
  label: 'Shop receipt',
  shop: 'SHOP',
  served: 'Served by: Ana',
  items: [
    { name: 'Listening', value: 'x ∞' },
    { name: 'Patience', value: 'plenty' },
  ],
  totalLabel: 'TOTAL',
  total: 'People',
  thanks: 'Thanks!',
}

function mountTicket() {
  return mount(ScratchTicket, {
    props: { receipt, hint: 'Scratch me', revealLabel: 'Reveal', codeComment: '// hidden' },
  })
}

describe('ScratchTicket', () => {
  it('shows one row per receipt item', () => {
    const wrapper = mountTicket()

    expect(wrapper.findAll('dt')).toHaveLength(2)
    expect(wrapper.find('article').attributes('aria-label')).toBe('Shop receipt')
  })

  it('hides the code until it is scratched', () => {
    const wrapper = mountTicket()

    expect(wrapper.find('.scratch__code--revealed').exists()).toBe(false)
  })

  it('reveals all the code with the button', async () => {
    const wrapper = mountTicket()

    await wrapper.find('button').trigger('click')

    expect(wrapper.find('.scratch__code--revealed').exists()).toBe(true)
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})
