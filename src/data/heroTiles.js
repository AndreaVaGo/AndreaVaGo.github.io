// Tiles that float around my name in the hero.
// x / y: position in % of the hero · fromX / fromY: where they fly in from (px)
// drift: how far they move while floating (px) · rotate: tilt (deg) · time: one float cycle (s)
// The chip texts live in the locales (hero.tiles), so they can be translated.
export const heroTiles = [
  { id: 'java', label: 'Java', text: 'Java', color: '#e76f00', x: 6.9, y: 9.2, fromX: 460, fromY: 280, drift: [8, -14], rotate: -8, time: 6 },
  { id: 'spring', label: 'Spring Boot', text: 'Spring', color: '#4f9a2e', x: 22.6, y: 3.9, fromX: 280, fromY: 320, drift: [-10, 12], rotate: 6, time: 7 },
  { id: 'vue', label: 'Vue', text: 'Vue', color: '#2f8f6a', x: 67.7, y: 3.9, fromX: -200, fromY: 320, drift: [-8, 14], rotate: 9, time: 6.5 },
  { id: 'pinia', label: 'Pinia', text: 'Pinia', color: '#d9a514', textColor: '#0a0a0a', x: 85.9, y: 11.8, fromX: -420, fromY: 280, drift: [10, 10], rotate: -7, time: 7.5 },
  { id: 'sql', label: 'MySQL', text: 'SQL', color: '#0d6e85', x: 91.1, y: 42.1, fromX: -480, fromY: 40, drift: [-12, -8], rotate: 5, time: 6 },
  { id: 'docker', label: 'Docker', text: 'Docker', color: '#1f7fcf', x: 85.1, y: 73.7, fromX: -420, fromY: -220, drift: [8, -12], rotate: -10, time: 6.8 },
  { id: 'junit', label: 'JUnit', text: 'JUnit', color: '#1d7f4f', x: 66.8, y: 82.9, fromX: -200, fromY: -290, drift: [10, 8], rotate: -5, time: 7.2 },
  { id: 'acompaname', label: 'Acompáñame', text: '', color: '#ff5fb8', x: 27.8, y: 82.9, fromX: 240, fromY: -290, drift: [12, -12], rotate: -9, time: 7 },
  { id: 'git', label: 'Git', text: 'git', color: '#d9472b', x: 8.7, y: 73.7, fromX: 440, fromY: -200, drift: [-8, 10], rotate: 6, time: 6.4 },
  { id: 'otakuhub', label: 'OtakuHub', text: 'OH', color: '#6b46c1', x: 1.7, y: 42.1, fromX: 520, fromY: 20, drift: [10, -10], rotate: -6, time: 7.4 },
]
