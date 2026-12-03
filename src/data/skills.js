// Icons of the bootcamp dock, in three groups: front, back and tools.
// `used: true` puts a dot under the icon (it's in my final project).
// The tooltip texts live in the locales (skills.tips), so they can be translated.
export const skillGroups = [
  [
    { id: 'html', text: 'HTML', color: '#e34f26' },
    { id: 'css', text: 'CSS', color: '#1572b6' },
    { id: 'js', text: 'JS', color: '#d4b40c', textColor: '#0a0a0a' },
    { id: 'ts', text: 'TS', color: '#3178c6' },
    { id: 'vue', text: 'Vue', color: '#2f8f6a', used: true },
    { id: 'pinia', text: 'Pinia', color: '#d9a514', textColor: '#0a0a0a', used: true },
  ],
  [
    { id: 'java', text: 'Java', color: '#e76f00', used: true },
    { id: 'spring', text: 'Spring', color: '#4f9a2e', used: true },
    { id: 'sql', text: 'SQL', color: '#0d6e85', used: true },
    { id: 'tdd', text: 'TDD', color: '#1d7f4f', used: true },
    { id: 'mvc', text: 'MVC', color: '#56337a' },
  ],
  [
    { id: 'git', text: 'git', color: '#d9472b', used: true },
    { id: 'docker', text: 'Docker', color: '#1f7fcf', used: true },
    { id: 'maven', text: 'Maven', color: '#c2410c' },
    { id: 'postman', text: 'API', color: '#ef5b25' },
    { id: 'terminal', text: '>_', color: '#2b2b2e' },
  ],
]
