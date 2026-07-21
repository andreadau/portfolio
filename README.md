<p align="center">
  <a href="https://andreadau.github.io/portfolio/" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Demo-%23818cf8?style=for-the-badge&logo=github-pages&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Vue-3.4-%2342b883?style=for-the-badge&logo=vuedotjs&logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-5-%23646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Sass-SCSS-%23cc6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
</p>

# Andrea D'Auria - Portfolio

My personal developer portfolio. Built with Vue 3 and Vite, styled with SCSS, and deployed to GitHub Pages.

**[Live site](https://andreadau.github.io/portfolio/)**

---

## What's in it

- A fake terminal (`andrea_os`) as the whole site, type commands or click the quick-command chips
- A "simple view" toggle for anyone who'd rather just read a normal page
- EN/IT language switching
- A tiny rule-based responder for non-command input (say hi, ask a question - no real AI, no API cost)
- A handful of terminal easter eggs (`sudo hire-me`, `neofetch`, `vim`, ...)
- Mobile responsive throughout

## Stack

| | |
|---|---|
| Framework | Vue 3.4 (Composition API) |
| Build | Vite 5.1 |
| Styles | SCSS, scoped per component |
| Architecture | Composables + separate data layer |
| Hosting | GitHub Pages via GitHub Actions |

## Structure

```
src/
├── components/          # TerminalOS.vue + matching .scss file
├── composables/         # useTerminalOS - terminal state & command logic
├── data/                # terminalOS.js - EN/IT content, skills
├── styles/              # Shared SCSS: base reset
├── App.vue              # Renders TerminalOS
└── main.js              # Entry point
```

## Run it locally

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Deployment

Pushes to `main` auto-deploy via GitHub Actions → GitHub Pages.

The workflow lives in `.github/workflows/deploy.yml` and the base path is set to `/portfolio/` in `vite.config.js`.

---

<p align="center">
 Built with coffee and <code>git push --force</code> (just kidding)
</p>
