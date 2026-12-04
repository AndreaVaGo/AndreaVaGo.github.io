<div align="center">

# 🎬 Andrea Vallina González · Portfolio

**From the shop counter to code: my career change told with a receipt, a film, polaroids and laptop stickers.**

[![Live site](https://img.shields.io/badge/Live_site-andreavago.github.io-FF5FB8?style=for-the-badge&logo=githubpages&logoColor=white)](https://andreavago.github.io)
[![Deploy](https://img.shields.io/github/actions/workflow/status/AndreaVaGo/AndreaVaGo.github.io/deploy.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/AndreaVaGo/AndreaVaGo.github.io/actions)
![Tests](https://img.shields.io/badge/Tests-66_passing-3DDC97?style=for-the-badge)

![Vue](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?style=flat-square&logo=pinia&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

</div>

---

## 📖 Table of contents

- [About the project](#-about-the-project)
- [Features](#-features)
- [Sections](#-sections)
- [Tech stack](#-tech-stack)
- [Project structure](#-project-structure)
- [How the effects work](#-how-the-effects-work)
- [Languages (ES / EN)](#-languages-es--en)
- [Testing](#-testing)
- [Getting started](#-getting-started)
- [Deployment (CI/CD)](#-deployment-cicd)
- [Git workflow](#-git-workflow)
- [Accessibility](#-accessibility)
- [Author](#-author)

---

## 🖤 About the project

This is my personal portfolio: **dark, modern and minimal**, with one star effect per section.

> I spent 12 years working with customers, then studied IT Systems and Networks (SMR) and Web Application Development (DAW), and completed the Full Stack bootcamp at **Factoría F5 Asturias**.

Instead of a template, every section is a **real object** that tells part of that story: a shop receipt you can scratch, a cinema that plays my career change as a film, my projects hanging on a clothesline, my laptop covered in stickers and a photocopier that copies my LinkedIn.

I built it from scratch with the tools I learned in the bootcamp. No UI libraries and no animation libraries: just Vue, CSS and a bit of canvas. 💜

> The first version told the same story as a metro line 🚇. You can still find it in the Git history.

---

## ✨ Features

- 🌍 **Bilingual**: Spanish and English, switched with a Pinia store
- 📱 **Responsive**: desktop, tablet and mobile
- 🎬 **Animated** with CSS (`@keyframes`, transitions, SVG strokes, `@property`) and a little JavaScript
- 🖱️ **Interactive**: scratch, click, drag, swipe and copy, also with the keyboard
- ♿ **Accessible**: semantic HTML, `aria` attributes, visible focus and `prefers-reduced-motion`
- 🧪 **66 tests**: 45 unit tests with Vitest and 21 end-to-end tests with Playwright in 3 browsers
- 🚀 **Automatic deployment** to GitHub Pages with GitHub Actions
- 🗂️ **Data-driven**: texts, film scenes, projects and stickers live in JSON / JS files

---

## 🗺️ Sections

| Section | What it shows | Star effect |
|---|---|---|
| ⌨️ **Intro** | `npm run andrea` in a terminal | My name decrypts from random symbols, then a pink circle fills the screen |
| ✍️ **Hero** | My name and what I build | My full name is drawn as a handwritten signature; "I build…" rolls in 3D |
| 🧾 **About me** | "From the counter to code" | A 2006 shop receipt you can scratch to reveal a Java class underneath; counters that count up |
| 🎬 **My film** | My career change, 2006 → today | A cinema: click the ticket, the curtain opens, the lights go down and the film plays |
| 📷 **Projects** | Acompáñame, Goxu and OtakuHub | Polaroids hanging on a swaying clothesline; take one down to see its details |
| 💻 **Bootcamp** | What I learned in 850 hours | My laptop covered in tech stickers you can peel and drag around |
| 📠 **Contact** | "Shall we talk?" | A photocopier that copies my LinkedIn link to your clipboard; my name in moving pink dots |

---

## 🛠️ Tech stack

| Technology | What I used it for |
|---|---|
| **Vue 3** (`<script setup>`) | Components, props, emits, `v-model`, composables, template refs |
| **Pinia** | Language store: state (`lang`), getter (`texts`) and action (`setLanguage`) |
| **Vite** | Dev server and build |
| **CSS** | Design tokens, Grid, Flexbox, `@keyframes`, `@property`, `mask-image`, `clip-path`, container queries (`cqw`), `:has()` |
| **SVG** | Signature, clothesline rope and film icons |
| **Canvas API** | The scratch mask of the receipt |
| **Clipboard API** | The photocopier |
| **Vitest + Vue Test Utils** | Unit tests for composables, store and components |
| **Playwright** | End-to-end tests in Chromium, Firefox and WebKit |
| **GitHub Actions + GitHub Pages** | Build and deploy on every push to `main` |

---

## 📁 Project structure

```
├── .github/workflows/
│   └── deploy.yml              # CI/CD: build and deploy to GitHub Pages
├── e2e/
│   └── vue.spec.js             # Playwright end-to-end tests
├── public/
│   ├── favicon.svg             # "AVG." icon
│   ├── og-image.png            # Social preview image
│   └── images/projects/        # Project screenshots
├── src/
│   ├── assets/main.css         # Design tokens and base styles
│   ├── components/
│   │   ├── IntroTerminal.vue       # Terminal intro
│   │   ├── TheHeader.vue           # Logo, "Open to work" badge, menu
│   │   ├── ActivityBadge.vue
│   │   ├── LanguageSwitch.vue
│   │   ├── HeroSection.vue         # Hero
│   │   ├── HeroSignature.vue
│   │   ├── WordRoll.vue
│   │   ├── TacticalLink.vue        # Buttons with depth
│   │   ├── AboutSection.vue        # About me
│   │   ├── ScratchTicket.vue
│   │   ├── CinemaSection.vue       # My film
│   │   ├── ProjectsSection.vue     # Projects
│   │   ├── ProjectClothesline.vue
│   │   ├── ProjectDetails.vue
│   │   ├── SkillsSection.vue       # Bootcamp
│   │   ├── StickerLaptop.vue
│   │   ├── ContactSection.vue      # Contact and footer
│   │   ├── PhotoCopier.vue
│   │   └── __tests__/
│   ├── composables/
│   │   ├── useInView.js        # Tells when an element is on screen
│   │   ├── useScramble.js      # Decrypt text effect
│   │   ├── useScratch.js       # Scratch mask with canvas
│   │   ├── useStickers.js      # Sticker positions and layers
│   │   └── __tests__/
│   ├── data/stickers.js        # Laptop stickers
│   ├── locales/                # es.json and en.json
│   ├── stores/language.js      # Pinia language store
│   ├── App.vue
│   └── main.js
└── index.html
```

---

## 🎬 How the effects work

Most effects are **CSS**. JavaScript only decides **when** they start or keeps a bit of state.

### ⌨️ Decrypting name (`useScramble.js`)

Every 50 ms a `setInterval` shows a few more real letters from the left and replaces the rest with random symbols. Spaces are kept, so the words keep their shape.

### ✍️ Signature (`HeroSignature.vue`)

The name is SVG text with a long `stroke-dasharray`. Animating `stroke-dashoffset` to `0` draws the outline letter by letter, then the fill fades in and the pink underline draws itself.

### 🧾 Scratch receipt (`useScratch.js`)

Every pointer move paints circles on a hidden `<canvas>`. The canvas becomes an image (`toDataURL`, once per frame with `requestAnimationFrame`) that is used as the `mask-image` of the code layer, so only the scratched parts are visible.

### 🔢 Counters (`AboutSection.vue`)

`@property --num` registers an integer custom property, so the browser can animate it from 0 to the final value and show it with `counter()`.

### 🎬 Cinema (`CinemaSection.vue`)

One class (`room--playing`) starts everything: the curtains slide, the lights dim, the beam flickers and each scene fades in with its own `animation-delay`. The 3-2-1 countdown animates the `content` of a pseudo-element.

### 📷 Clothesline (`ProjectClothesline.vue`)

Each photo hangs from the rope at the height of a quadratic curve and sways with a `rotate` animation from its top edge. On hover the rope bounces by animating the SVG path `d`.

### 💻 Sticker laptop (`useStickers.js`)

Sticker positions are stored in % of the lid and kept inside it with `clamp`. Dragging uses pointer events with `setPointerCapture`; the last touched sticker goes on top. Sizes use container query units (`cqw`), so everything scales with the laptop.

### 📠 Photocopier (`PhotoCopier.vue`)

`navigator.clipboard.writeText` copies the link. The component moves through three states (`idle → copying → copied`, or `error`) and each state is just a CSS class.

### ♿ Reduced motion

If *reduce motion* is on, the intro is skipped and a `prefers-reduced-motion` media query stops or shortens the animations.

---

## 🌍 Languages (ES / EN)

All the texts are in `src/locales/es.json` and `src/locales/en.json`, with exactly the same keys. The Pinia store returns the texts of the selected language:

```js
const lang = ref('es')
const texts = computed(() => messages[lang.value])
```

When the language changes, `setLanguage` also updates `<html lang="…">`, so screen readers pronounce the page correctly.

---

## 🧪 Testing

| Type | Tool | Tests | What they check |
|---|---|:---:|---|
| Unit | Vitest | 45 | Composables, language store and components |
| End-to-end | Playwright | 21 | Navigation, language switch, film, projects and contact (7 tests × 3 browsers) |

- Time-based effects are tested with **fake timers** (`vi.useFakeTimers`)
- The clipboard is **stubbed** to test both success and error
- E2E tests find elements **by role**, the same way a person or a screen reader would
- The clothesline e2e test runs with **reduced motion**, so the swaying photos stay still

---

## 🚀 Getting started

**Requirements:** Node.js 22 or newer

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
| `npm run test:unit` | Runs the unit tests with Vitest |
| `npx playwright install` | Downloads the browsers for Playwright (only the first time) |
| `npm run test:e2e` | Runs the end-to-end tests with Playwright |
| `npm run lint` | Checks the code style |

---

## ⚙️ Deployment (CI/CD)

```
push to main → install dependencies → build → upload dist/ → deploy to GitHub Pages
```

Every change merged into `main` is live at **[andreavago.github.io](https://andreavago.github.io)** in about a minute.

---

## 🌿 Git workflow

- `main` → what is published
- `dev` → integration branch
- `feat/…`, `fix/…`, `style/…`, `chore/…`, `docs/…` → one branch per task, merged into `dev` with a Pull Request (created with GitHub CLI), then `dev` into `main`
- Conventional Commits, one change per commit

---

## ♿ Accessibility

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `figure`, lists
- One `h1` (my name) and a clear `h2` → `h3` hierarchy
- Every interactive object is a real `button` or link: the ticket, the photos, the stickers and the copier
- `aria-pressed`, `aria-label`, `role="status"` and `aria-live` where they help
- Keyboard: stickers move with the arrow keys and the receipt has a "scratch it all" button
- Visible focus (`:focus-visible`) and `prefers-reduced-motion`

---

## 👩‍💻 Author

**Andrea Vallina González** · Full Stack Developer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/andrea-vallina-gonzalez/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AndreaVaGo)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5FB8?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://andreavago.github.io)

<div align="center">

*To be continued…* 🎬💜

</div>
