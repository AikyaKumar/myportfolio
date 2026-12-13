# myportfolio

Personal portfolio of Aikya Sira Kumar, Data Scientist.
Built with React, TypeScript and SCSS (Vite). Night-sky and golden-sky animated backgrounds, a scroll-driven
career route, a reader "lens" switcher, an interactive skill/project graph, case-study pop-ups and a boarding-pass contact card.

## Structure
```
build/              production build (what gets published)
public/assets/      photos, logos, resume.pdf   <- put new images here
src/
  data/             all your content: projects.ts, story.ts (chapters, habits, lenses, toolbox), icons.ts
  components/       Hero, Journey, Habits, SkillGraph, Projects, ProjectDialog, Beyond, Contact ...
  hooks/            scroll and reveal helpers
  lib/background.ts the animated night/golden sky (unchanged)
  styles/           SCSS partials; _tokens.scss holds the colours of both backgrounds
index.html          Vite entry
.github/workflows/  GitHub Actions deploy
```

## Run and edit
```
npm install
npm run dev        # local preview
npm run build      # type-check + build into build/
```
Edit text in `src/data/*`. Reference images as `asset('file.jpeg')` (from `src/lib/asset.ts`), never as `/assets/...`:
the helper keeps the URL relative so images load on GitHub project pages too.

## Deploy
**GitHub Actions (recommended):** Settings > Pages > Source: *GitHub Actions*, then push to `main`.
The workflow runs `npm ci && npm run build` and publishes `build/`.

**gh-pages branch (alternative):** `npm run deploy`. Use only one of the two methods.
