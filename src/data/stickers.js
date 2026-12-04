// Stickers on my bootcamp laptop.
// x / y: position in % of the laptop lid · rotate: tilt (deg) · size: width on a 980px lid
// shape: pill, circle, square, hex or badge · used: in my final project (gets a ★)
// The tooltip texts live in the locales (skills.tips), so they can be translated.
export const stickers = [
  { id: 'html', text: 'HTML', color: '#e34f26', shape: 'pill', x: 6, y: 10, rotate: -12, size: 120 },
  { id: 'css', text: 'CSS', color: '#1572b6', shape: 'circle', x: 25, y: 6, rotate: 8, size: 96 },
  { id: 'js', text: 'JS', color: '#f7df1e', textColor: '#0a0a0a', shape: 'square', x: 40, y: 12, rotate: -6, size: 88 },
  { id: 'ts', text: 'TS', color: '#3178c6', shape: 'square', x: 54, y: 5, rotate: 10, size: 80 },
  { id: 'vue', text: 'Vue', color: '#42b883', textColor: '#0a0a0a', shape: 'hex', x: 67, y: 10, rotate: -8, size: 110, used: true },
  { id: 'pinia', text: 'Pinia', color: '#ffd859', textColor: '#0a0a0a', shape: 'circle', x: 83, y: 7, rotate: 14, size: 100, used: true },
  { id: 'java', text: 'Java', color: '#e76f00', shape: 'pill', x: 5, y: 44, rotate: 6, size: 140, used: true },
  { id: 'spring', text: 'Spring Boot', color: '#6db33f', shape: 'pill', x: 24, y: 42, rotate: -4, size: 190, used: true },
  { id: 'sql', text: 'MySQL', color: '#00758f', shape: 'circle', x: 49, y: 38, rotate: 9, size: 110, used: true },
  { id: 'tdd', text: 'TDD', color: '#1d7f4f', shape: 'badge', x: 65, y: 42, rotate: -10, size: 100, used: true },
  { id: 'mvc', text: 'MVC', color: '#56337a', shape: 'square', x: 82, y: 40, rotate: 7, size: 90 },
  { id: 'git', text: 'git', color: '#f05032', shape: 'hex', x: 7, y: 70, rotate: -9, size: 100, used: true },
  { id: 'docker', text: 'Docker', color: '#2496ed', shape: 'pill', x: 23, y: 76, rotate: 5, size: 150, used: true },
  { id: 'maven', text: 'Maven', color: '#c2410c', shape: 'badge', x: 45, y: 70, rotate: -7, size: 110 },
  { id: 'postman', text: 'Postman', color: '#ef5b25', shape: 'circle', x: 62, y: 72, rotate: 12, size: 110 },
  { id: 'me', text: 'AVG ♥', color: '#ff5fb8', textColor: '#0a0a0a', shape: 'pill', x: 31, y: 25, rotate: 6, size: 120 },
  { id: 'heart', text: '♥', color: '#ff5fb8', shape: 'circle', x: 57, y: 22, rotate: -12, size: 72 },
  { id: 'shrug', text: '¯\\_(ツ)_/¯', color: '#ffc2e2', textColor: '#0a0a0a', shape: 'pill', x: 3, y: 25, rotate: -5, size: 160 },
  { id: 'undo', text: 'Ctrl+Z', color: '#ff2e93', shape: 'square', x: 87, y: 25, rotate: 10, size: 84 },
  { id: 'terminal', text: '>_', color: '#1c1c1f', textColor: '#3ddc97', shape: 'square', x: 80, y: 72, rotate: -5, size: 86 },
]
