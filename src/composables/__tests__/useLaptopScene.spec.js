import { describe, it, expect } from 'vitest'
import { getLaptopState, getProjectStop } from '../useLaptopScene'

describe('getLaptopState', () => {
  it('starts closed, on the first project', () => {
    expect(getLaptopState(0, 3)).toEqual({ open: 0, slide: 0 })
  })

  it('ends open, on the last project', () => {
    expect(getLaptopState(1, 3)).toEqual({ open: 1, slide: 2 })
  })

  it('does not change the project until the laptop is open', () => {
    expect(getLaptopState(0.3, 3)).toEqual({ open: 1, slide: 0 })
  })
})

describe('getProjectStop', () => {
  it('takes you to the project you choose', () => {
    const projects = [0, 1, 2]
    const slides = projects.map((index) => getLaptopState(getProjectStop(index, 3), 3).slide)

    expect(slides).toEqual(projects)
  })
})
