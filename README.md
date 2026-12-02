# Sanjay V — Premium Animated Developer Portfolio

A premium, dark-themed, highly interactive software-developer portfolio built with **React + Vite**, **Tailwind CSS**, **GSAP / ScrollTrigger**, **Lenis** smooth scrolling, and **Lucide** icons. Inspired by the cinematic, editorial animation language of creative-agency sites.

> Original work. Visual/interaction inspiration only — no third-party source code, branding, or assets are used.

---

## ✦ Features

- **Cinematic preloader** — name reveal, 0→100 counter, progress bar, slide-up reveal (GSAP timeline).
- **Scroll-progress bar** — a thin accent gradient bar pinned to the top tracks overall page scroll.
- **Oversized hero** — split-word name reveal with no FOUC flash, rotating role label, parallax, floating accents, animated aurora background, availability indicator, animated scroll cue.
- **Editorial About** — animated heading, bio reveal, portrait with 3D hover tilt, a "currently" block, and count-up statistics (fixed: the count-up now actually fires).
- **Interactive Skills** — categorized tech pills, staggered scroll reveals, hover lift, infinite marquee strip.
- **Animated timeline Experience** — scroll-driven progress line, node pop-ins, staggered content, hover backdrops and node scale.
- **Selected Works** — large alternating project showcases with clip-path image reveals, cursor-following drift, hover zoom, 3D tilt, and a contextual "View" cursor label.
- **Project detail modal** — clip-reveal open, focus trap, Escape / backdrop close, full overview + stack + challenges + implementation.
- **Oversized statement** — scroll-scrubbed word brightening.
- **Contact** — magnetic CTA, animated channel list with sliding arrows.
- **Custom cursor** (desktop only) with contextual labels ("View", "Open", "Explore"), **magnetic buttons**, **Lenis smooth scroll**, **film-grain overlay**.
- Fully **responsive** (375px → 1440px+), **keyboard accessible**, and respects **`prefers-reduced-motion`**.

---

## ✦ Tech stack

| Layer        | Tool                                   |
| ------------ | -------------------------------------- |
| Framework    | React 18 + Vite 5                      |
| Language     | JavaScript (ES6+)                      |
| Styling      | Tailwind CSS 3                         |
| Animation    | GSAP 3 + ScrollTrigger (primary)       |
| Smooth scroll| Lenis                                  |
| Icons        | lucide-react                           |

GSAP is the single animation engine — no overlapping libraries.

---

## ✦ Project structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── AnimatedText.jsx
    │   ├── CustomCursor.jsx
    │   ├── Footer.jsx
    │   ├── MagneticButton.jsx
    │   ├── Navbar.jsx
    │   ├── Preloader.jsx
    │   ├── ProjectCard.jsx
    │   ├── ProjectModal.jsx
    │   ├── ProjectVisual.jsx
    │   ├── ScrollProgress.jsx
    │   └── SectionHeading.jsx
    ├── sections/
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Skills.jsx
    │   ├── Experience.jsx
    │   ├── Projects.jsx
    │   ├── Statement.jsx
    │   └── Contact.jsx
    ├── data/
    │   ├── personalInfo.js
    │   ├── skills.js
    │   ├── experience.js
    │   └── projects.js
    ├── hooks/
    │   ├── useSmoothScroll.js
    │   └── useScrollAnimation.js
    └── styles/
        ├── global.css
        └── animations.css
```

---

## ✦ Getting started

### Prerequisites

- **Node.js 18+** and npm — <https://nodejs.org>

### Windows (PowerShell)

```powershell
# 1. Navigate into the project folder
cd path\to\portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev

# 4. Production build → ./dist
npm run build

# 5. Preview the production build locally
npm run preview
```

### macOS / Linux

```bash
cd path/to/portfolio
npm install
npm run dev        # development
npm run build      # production build into ./dist
npm run preview    # preview the production build
```

---

## ✦ Customising your content

Everything is data-driven. Edit these files and the whole site updates:

| What to change            | File                                   |
| ------------------------- | -------------------------------------- |
| Name, roles, bio, stats, **email, social links, resume** | `src/data/personalInfo.js` |
| Skills / categories       | `src/data/skills.js`                   |
| Experience / roles        | `src/data/experience.js`               |
| Projects (title, tech, details, links) | `src/data/projects.js`    |

**Before deploying, replace these example persona details with your own** (marked clearly in `personalInfo.js` and `experience.js`):

- `email` → your real email (currently `sanjay.v.dev@gmail.com` as an example)
- `social.github`, `social.linkedin` → your real profile URLs (currently `github.com/sanjay-v-dev` / `linkedin.com/in/sanjay-v-dev` as examples)
- `social.resume` → add your CV as `public/resume.pdf` and keep the path, or change the value
- `experience` → the second "Independent / Freelance" entry is an example; replace with your real history
- Each project's `links.github` and `links.demo` → your real repo / demo URLs (currently patterned example URLs)

### Accent colour

Change the accent everywhere by editing `--color-accent` in `src/styles/global.css` and `accent` in `tailwind.config.js`. Per-project accents live in each project's `accent` field in `src/data/projects.js`.

### Project visuals

`src/components/ProjectVisual.jsx` renders original, abstract SVG mockups themed per project. To use real screenshots instead, drop images into `src/assets/images/`, import them, and render an `<img>` inside the card's visual container.

### Portrait

The About section shows a stylised initials placeholder. Replace it with a real photo by swapping the placeholder block in `src/sections/About.jsx` for an `<img>`.

---

## ✦ Deployment

This is a static single-page app — `npm run build` outputs a fully static `dist/` folder. Deploy it anywhere.

### Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import the project at <https://vercel.com/new>.
3. Vercel auto-detects Vite. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy.

Or via CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

A `vercel.json` is included with the SPA/rewrite defaults.

### Netlify

1. Push the repo to your Git provider.
2. New site from Git at <https://app.netlify.com/start>.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

Or via CLI:

```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

A `netlify.toml` is included with the build settings and security headers.

### Any static host (GitHub Pages, Cloudflare Pages, S3, …)

Run `npm run build` and serve the contents of `dist/`. Because this is a single-page scroll site (no client-side routing), no SPA rewrite rules are strictly required.

---

## ✦ Accessibility & performance

- Semantic HTML, labelled controls, visible focus rings, keyboard-operable project cards and modal (Enter/Space to open, Escape to close, focus trap).
- `prefers-reduced-motion` disables Lenis, the custom cursor, and all non-essential GSAP motion; content is shown immediately.
- Custom cursor and magnetic effects are desktop / fine-pointer only — touch devices get native, optimised interaction.
- GSAP contexts + ScrollTrigger cleanup on unmount; no leaked triggers.
- Lazy, GPU-friendly transforms (`x/y/scale/opacity`) — no layout-thrashing animations.

---

## ✦ Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Vite dev server with HMR       |
| `npm run build`   | Type-check-free production build     |
| `npm run preview` | Preview the built site locally      |

---

## ✦ License

Personal portfolio source. Replace the placeholder identity/contact details with your own before publishing.
