// Writing text on a canvas is slow, so we write each letter once per color
// and then we copy it many times, like a rubber stamp
export function makeStamps(text, size, colors) {
  const letters = [...new Set(text.replaceAll(' ', ''))]
  const sheet = document.createElement('canvas')
  sheet.width = size * letters.length
  sheet.height = size * colors.length

  const context = sheet.getContext('2d')
  context.font = `700 ${size * 0.75}px 'JetBrains Mono', monospace`
  context.textAlign = 'center'
  context.textBaseline = 'middle'

  colors.forEach((color, line) => {
    context.fillStyle = color
    letters.forEach((letter, index) =>
      context.fillText(letter, (index + 0.5) * size, (line + 0.5) * size),
    )
  })

  return { sheet, size, letters: new Map(letters.map((letter, index) => [letter, index])) }
}
