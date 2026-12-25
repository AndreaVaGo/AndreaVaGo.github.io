import { portraitCode } from '@/data/portraitCode'

// The chapters of my journey. The letters draw one object in each chapter.
// year: what the big number shows · letters: what the object is made of
// draw: the object, on a sheet of 480 x 480. White lines, grey fills and one pink detail.
// The texts live in the locales (journey.chapters), so they can be translated.
export const SHEET = 480

const WHITE = '#ffffff'
const GREY = '#5a5a5a'
const PINK = '#ff5fb8'

// Small helpers to draw. Each one receives the canvas context (pen) first
function paint(pen, fill, line) {
  if (fill) {
    pen.fillStyle = fill
    pen.fill()
  }
  if (line) {
    pen.strokeStyle = line
    pen.stroke()
  }
}

function box(pen, x, y, width, height, radius, fill, line = WHITE) {
  pen.beginPath()
  pen.roundRect(x, y, width, height, radius)
  paint(pen, fill, line)
}

function circle(pen, x, y, radius, fill, line) {
  pen.beginPath()
  pen.arc(x, y, radius, 0, Math.PI * 2)
  paint(pen, fill, line)
}

function arc(pen, x, y, radius, from, to) {
  pen.beginPath()
  pen.arc(x, y, radius, from * Math.PI, to * Math.PI)
  paint(pen, null, WHITE)
}

function lines(pen, points, { fill = null, line = WHITE, closed = false } = {}) {
  pen.beginPath()
  points.forEach(([x, y]) => pen.lineTo(x, y))
  if (closed) pen.closePath()
  paint(pen, fill, line)
}

function text(pen, words, x, y, size, color) {
  pen.font = `800 ${size}px 'Inter Tight', sans-serif`
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  pen.fillStyle = color
  pen.fillText(words, x, y)
}

function cashRegister(pen) {
  lines(pen, [
    [240, 210],
    [240, 180],
  ])
  box(pen, 128, 84, 224, 98, 12, '#2c2c2c')
  text(pen, '12,95', 240, 136, 72, PINK)

  const body = [
    [112, 344],
    [146, 212],
    [334, 212],
    [368, 344],
  ]
  lines(pen, body, { fill: GREY, closed: true })

  // Three rows of four keys, a bit wider at the bottom
  for (let row = 0; row < 3; row++) {
    for (let key = 0; key < 4; key++) {
      circle(pen, 186 + key * 36 + (key - 1.5) * row * 5, 240 + row * 36, 11, WHITE)
    }
  }

  box(pen, 66, 344, 348, 78, 10, GREY)
  lines(pen, [
    [196, 384],
    [284, 384],
  ])
}

function router(pen) {
  lines(pen, [
    [126, 306],
    [92, 130],
  ])
  lines(pen, [
    [354, 306],
    [388, 130],
  ])
  arc(pen, 240, 262, 46, 1.22, 1.78)
  arc(pen, 240, 262, 88, 1.22, 1.78)
  arc(pen, 240, 262, 130, 1.22, 1.78)
  circle(pen, 240, 256, 13, WHITE)

  box(pen, 62, 306, 356, 92, 22, GREY)
  for (let light = 0; light < 5; light++) circle(pen, 124 + light * 34, 352, 9, PINK)
  lines(pen, [
    [310, 352],
    [374, 352],
  ])
}

function browser(pen) {
  box(pen, 40, 78, 400, 324, 22, '#3a3a3a')
  lines(pen, [
    [40, 136],
    [440, 136],
  ])
  for (let dot = 0; dot < 3; dot++) circle(pen, 76 + dot * 32, 107, 9, WHITE)

  // The symbol </>
  lines(pen, [
    [178, 206],
    [106, 270],
    [178, 334],
  ])
  lines(pen, [
    [302, 206],
    [374, 270],
    [302, 334],
  ])
  const slash = [
    [262, 192],
    [218, 348],
  ]
  lines(pen, slash, { line: PINK })
}

function person(pen, x, y, size, line) {
  // A black shape behind separates each person from the others
  box(pen, x - 78 * size, y + 62 * size, 156 * size, 200 * size, 78 * size, '#0e0e0e', null)
  const shoulders = [74 * size, 74 * size, 12, 12]
  box(pen, x - 74 * size, y + 66 * size, 148 * size, 150 * size, shoulders, GREY, line)
  circle(pen, x, y, 46 * size, GREY, line)
}

function team(pen) {
  person(pen, 112, 214, 0.86, WHITE)
  person(pen, 368, 214, 0.86, WHITE)
  person(pen, 240, 176, 1.1, PINK)
}

function headset(pen) {
  arc(pen, 240, 236, 146, 1, 2)
  box(pen, 62, 222, 70, 126, 26, GREY)
  box(pen, 348, 222, 70, 126, 26, GREY)

  pen.beginPath()
  pen.moveTo(384, 348)
  pen.quadraticCurveTo(376, 420, 282, 420)
  paint(pen, null, WHITE)
  box(pen, 208, 398, 76, 44, 22, PINK, null)
}

// Only the h, so it works in both languages
function hours(pen) {
  text(pen, '850', 204, 240, 196, WHITE)
  text(pen, 'h', 416, 240, 196, PINK)
}

// The last chapter is my photo
function me(pen, photo) {
  pen.drawImage(photo, 0, 0, SHEET, SHEET)
}

export const journey = [
  { year: 2006, letters: '12,95 3,50 TOTAL 24,00 x2 0,99', draw: cashRegister },
  { year: 2019, letters: '192.168.1.1 ping ssh :~$ 255.0', draw: router },
  { year: 2021, letters: '<div> <h1> </body> .css <a>', draw: browser },
  { year: 2023, letters: 'git pull merge review #12', draw: team },
  { year: 2024, letters: 'ticket #0421 reiniciar OK', draw: headset },
  { year: 2026, letters: '@Test @Service ref() assertThat', draw: hours },
  { year: 2026, letters: portraitCode, draw: me },
]
