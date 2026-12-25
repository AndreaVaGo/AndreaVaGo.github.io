// Keeps a number between 0 and 1
export const limit = (number) => Math.min(1, Math.max(0, number))

// Smooth step from 0 to 1: starts slowly, goes fast and stops slowly
export function ease(number) {
  const x = limit(number)
  return x * x * (3 - 2 * x)
}
