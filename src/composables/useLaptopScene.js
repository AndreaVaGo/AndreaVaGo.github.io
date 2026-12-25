// The laptop opens during the first part of the scroll,
// and the rest of the scroll is shared between the projects
const OPENING = 0.3

// Smooth step: starts slowly, goes fast and stops slowly
function ease(number) {
  const x = Math.min(1, Math.max(0, number))
  return x * x * (3 - 2 * x)
}

// From the scroll (0 to 1) to the state of the laptop.
// open: 0 closed, 1 open · slide: 0 is the first project, 1 the second...
export function getLaptopState(progress, total) {
  const share = (1 - OPENING) / total
  let slide = 0

  // Each project after the first one adds one step to the slide
  for (let index = 1; index < total; index++) {
    slide += ease((progress - OPENING - share * index + 0.05) / 0.1)
  }

  return { open: ease(progress / OPENING), slide }
}

// The other way round: how much we have to scroll to see a project
export function getProjectStop(index, total) {
  return OPENING + ((1 - OPENING) / total) * (index + 0.55)
}
