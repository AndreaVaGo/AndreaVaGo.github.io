<div align="center">

# 🖤 Andrea Vallina González · Portfolio

**From the shop counter to code: my career change, told with letters that fall, travel and build things.**

[![Live site](https://img.shields.io/badge/Live_site-andreavago.github.io-FF5FB8?style=for-the-badge&logo=githubpages&logoColor=white)](https://andreavago.github.io)
[![Deploy](https://img.shields.io/github/actions/workflow/status/AndreaVaGo/AndreaVaGo.github.io/deploy.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/AndreaVaGo/AndreaVaGo.github.io/actions)
![Tests](https://img.shields.io/badge/Tests-95_passing-3DDC97?style=for-the-badge)

![Vue](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?style=flat-square&logo=pinia&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

<img src="public/og-image.png" alt="The first screen: my name next to my portrait, with the hair made of code" width="800" />

</div>

---

## 📖 Table of contents

- [About the project](#-about-the-project)
- [Sections](#-sections)
- [Tech stack](#-tech-stack)
- [How the effects work](#-how-the-effects-work)
- [Project structure](#-project-structure)
- [Languages (ES / EN)](#-languages-es--en)
- [Testing](#-testing)
- [Getting started](#-getting-started)
- [Deployment and Git workflow](#-deployment-and-git-workflow)
- [Accessibility](#-accessibility)
- [Working with AI](#-working-with-ai)
- [Author](#-author)

---

## 🖤 About the project

This is my personal portfolio: black and white, with a little pink.

> I spent 12 years working with customers, then studied IT Systems and Networks (SMR) and Web Application Development (DAW), and completed the Full Stack bootcamp at **Factoría F5 Asturias**.

The whole page has one idea: **letters**. My hair is made of code, the letters fall when you scroll, and later they build an object for each chapter of my journey.

There are no UI, animation or 3D libraries: just Vue, CSS and canvas.

> The older versions told the same story as a metro line 🚇 and as a film 🎬. You can still find them in the Git history.

---

## 🗺️ Sections

| Section | What it shows | Star effect |
|---|---|---|
| ⌨️ **Intro** | `npm run andrea` in a terminal | My name decrypts from random symbols |
| 👩‍💻 **Hero** | My name and what I build | A portrait where my face is a photo and my hair is code. Scroll and the letters fall |
| 💻 **Projects** | Acompáñame, Goxu and OtakuHub | A 3D laptop that opens with the scroll. The screens get their color with the mouse |
| 🧾 **About me** | "From the counter to code" | A sentence that lights up word by word |
| 🧭 **Journey** | From 2006 to today | Thousands of letters build a cash register, a router, a browser… and finally my face |
| 🛠️ **What I work with** | My tools and certificates | Two giant rows that move in opposite directions |
| 💬 **Contact** | "Shall we talk?" | Letters that get heavier near the mouse |

---

## 🛠️ Tech stack

| Technology | What it is used for |
|---|---|
| **Vue 3** (`<script setup>`) | Components, props, emits, composables and template refs |
| **Pinia** | Language store: state (`lang`), getter (`texts`) and action (`setLanguage`) |
| **Vite** | Dev server and build |
| **CSS** | Sticky scenes, 3D transforms, masks, scroll-driven animations and container queries |
| **Canvas API** | The code portrait and the letters of my journey |
| **Vitest + Vue Test Utils** | Unit tests |
| **Playwright** | End-to-end tests in Chromium, Firefox and WebKit |
| **GitHub Actions + GitHub Pages** | Build and deploy on every push to `main` |

---

## 🎬 How the effects work

### 📜 Scroll scenes (`useScrollProgress.js`)

A scene is taller than the screen and its stage is `position: sticky`, so it stays still while we scroll. The composable tells how much of the scene we have scrolled, from 0 to 1. The hero, the laptop and the journey all use it.

### 👩‍💻 Code portrait (`useCodePortrait.js`)

A small copy of my photo is drawn on a hidden canvas to read how bright each part is. Each cell becomes a letter with that light. A CSS mask hides the photo little by little in my hair, so only the letters stay there.

### 💻 3D laptop (`useLaptopScene.js`, `ProjectLaptop.vue`)

The laptop is made of `div`s with `transform-style: preserve-3d`. The scroll decides the angle of the lid and which project is on the screen.

### 🧾 Words that light up (`AboutSection.vue`) and moving rows (`SkillsSection.vue`)

Only CSS. With `animation-timeline: view()` the clock of the animation is the scroll, not the time.

### 🧭 Letters in 3D (`useLetterCloud.js`)

1. `getChapter` turns the scroll into a chapter
2. `readPoints` reads a drawing and takes one point every few pixels
3. `travel` moves each letter from one object to the next one
4. `rotate` turns the point in space: the closest ones look bigger

The letters are written once and then copied many times (`letterStamps.js`), because writing text on a canvas is slow.

### 💬 Heavy letters (`useHeavyLetters.js`)

Inter Tight is a variable font, so it has all the weights from 300 to 900. The distance from the mouse to each letter decides its weight.

---

## 📁 Project structure

```
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── e2e/vue.spec.js                # Playwright tests
├── public/                        # Icon, social image, photo and screenshots
└── src/
    ├── assets/main.css            # Design tokens and base styles
    ├── components/                # One component per section, and their parts
    ├── composables/               # The logic of the effects
    ├── data/                      # The code of the portrait and the drawings of my journey
    ├── locales/                   # es.json and en.json
    ├── stores/language.js         # Pinia language store
    └── utils/                     # Small helpers
```

The unit tests live next to the code, in `__tests__` folders.

---

## 🌍 Languages (ES / EN)

All the texts are in `src/locales/es.json` and `src/locales/en.json`, with the same keys. The Pinia store returns the texts of the selected language:

```js
const lang = ref('es')
const texts = computed(() => messages[lang.value])
```

When the language changes, `setLanguage` also updates `<html lang="…">`, so screen readers pronounce the page correctly.

---

## 🧪 Testing

| Type | Tool | Tests | What they check |
|---|---|:---:|---|
| Unit | Vitest | 62 | Composables, language store and components |
| End-to-end | Playwright | 33 | Menu, languages, projects, journey, tools and contact (11 tests × 3 browsers) |

- The math of the effects is in small functions without canvas or DOM, so it is easy to test
- Effects that depend on time use **fake timers** (`vi.useFakeTimers`)
- E2E tests find elements **by role** when they can, the same way a screen reader would
- The version with **reduced motion** has its own tests

---

## 🚀 Getting started

**Requirements:** Node.js 22.18 or newer

```bash
git clone https://github.com/AndreaVaGo/AndreaVaGo.github.io.git
cd AndreaVaGo.github.io
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run test:unit` | Runs the unit tests |
| `npx playwright install` | Downloads the browsers for Playwright (only the first time) |
| `npm run test:e2e` | Runs the end-to-end tests |
| `npm run lint` | Checks the code and fixes what it can |

---

## 🌿 Deployment and Git workflow

```
push to main → install dependencies → build → deploy to GitHub Pages
```

- `main` → what is published
- `dev` → integration branch
- `feat/…`, `fix/…`, `chore/…`, `docs/…` → one branch per task, merged into `dev` with a Pull Request, and then `dev` into `main`
- Conventional Commits, one change per commit

---

## ♿ Accessibility

- Semantic HTML, with one `h1` (my name) and a clear hierarchy of headings
- Decorative canvases and loose letters are hidden from screen readers, and the texts stay readable
- With `prefers-reduced-motion` there is no intro, the scroll scenes are short and the journey is a normal list
- Visible focus, and buttons and links that work with the keyboard

---

## 🤖 Working with AI

I made this version together with **Claude**, an AI assistant. I chose the style, the story and the direction of each section. Claude wrote most of the code of the effects and explained how they work. I tested every change, asked for corrections and took each one to production with my own commits and Pull Requests.

---

## 👩‍💻 Author

**Andrea Vallina González** · Full Stack Developer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/andrea-vallina-gonzalez/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AndreaVaGo)

<div align="center">

*To be continued…* 🖤

</div>
