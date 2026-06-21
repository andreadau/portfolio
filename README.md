<p align="center">
  <a href="https://andreadau.github.io/portfolio/" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Demo-%23818cf8?style=for-the-badge&logo=github-pages&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Vue-3.4-%2342b883?style=for-the-badge&logo=vuedotjs&logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-5-%23646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Sass-SCSS-%23cc6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
</p>

<h1 align="center">Andrea D'Auria — Portfolio</h1>

<p align="center">
  A modern, animated developer portfolio built with <strong>Vue 3</strong> + <strong>Vite</strong>, featuring a modular component architecture, SCSS design system, and an interactive memory card game.
</p>

<p align="center">
  <a href="https://andreadau.github.io/portfolio/" target="_blank">andreadau.github.io/portfolio</a>
</p>

---

## ✨ Features

- **Animated Hero** — Typewriter effect cycling through developer taglines
- **Scroll Animations** — Intersection Observer–powered fade-in transitions
- **Frosted Glass Navbar** — `backdrop-filter` blur that adapts on scroll
- **Interactive Memory Game** — 3D card-flip minigame with timer and move counter
- **Floating Particles** — CSS-only animated background particles
- **Fully Responsive** — Mobile-first design with breakpoint-specific layouts
- **Dark Theme** — Custom design tokens via SCSS variables

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3.4 (Composition API) |
| Build Tool | Vite 5.1 |
| Styling | SCSS with scoped component styles |
| Architecture | Composables + data layer separation |
| Deployment | GitHub Pages via GitHub Actions |

## 📂 Project Structure

```
src/
├── components/          # 10 scoped Vue components + .scss pairs
├── composables/         # useScrollState, useTypewriter, useObserve
├── data/                # Static portfolio data (links, experience, skills, etc.)
├── styles/              # Shared SCSS: variables, base, animations
├── App.vue              # Thin orchestrator component
└── main.js              # Entry point
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

Automatically deployed to GitHub Pages on every push to `main` via GitHub Actions.

- **URL:** [andreadau.github.io/portfolio](https://andreadau.github.io/portfolio/)
- **Base path:** `/portfolio/`
- **Workflow:** `.github/workflows/deploy.yml`

## 🎮 The Memory Game

Because every portfolio needs a little fun:

- 8 pairs of tech-themed emoji cards
- 3D CSS flip animations
- Move counter + live timer
- Contextual win messages based on performance
- Full reset & shuffle on replay

> *"Still deciding whether to contact me? Test your memory in the meantime."*

---

<p align="center">
  Built with ☕ and <code>git push --force</code> (just kidding)
</p>
