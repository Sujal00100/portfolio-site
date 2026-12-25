# My Developer Portfolio

My personal space on the web to share what I’m building, what I’m learning, and the experiences along the way. I’m a Computer Science & Engineering student at NIT Hamirpur, interested in web development, AI-powered tools, and problem solving.

The site uses a dark palette with mint and violet accents, soft gradients, rounded surfaces, and interactive project previews. A continuous scrolling layout connects my work, experience, and a small game for visitors to try.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 | Components, state, and interactive UI |
| TypeScript | Type checking and typed event handling |
| Vite 6 | Development server and production bundling |
| Tailwind CSS 4 | Styling integration through the Vite plugin |
| Custom CSS | Layouts, responsive styles, gradients, and animations |
| Inline SVG | Icons and small visual elements |
| GitHub Pages | Hosting with automatic GitHub Actions deployments |
| Netlify | Alternative static hosting configuration |

The site runs entirely in the browser. It does not require a backend, database, API keys, or environment variables.

## Features

- **Single-page navigation** with a sticky navbar, smooth scrolling, active section highlighting, and direct section links.
- **Interactive project deck** in the hero that fans open on hover or keyboard focus. Clicking or tapping shuffles through projects one at a time. The selected project opens in a floating preview with its description, technologies, and available demo and source links.
- **About and experience sections** with my portrait, education, toolkit, internship, and leadership experience.
- **Stacking project gallery** with rounded cards that layer while scrolling on desktop, category filters, hover effects, and repository and live-demo links. Mobile displays the cards in a readable sequence.
- **Red-or-black roulette** with an animated wheel, session win counter, and confetti on a winning spin. Just for fun, with no monetary stakes.
- **Contact options** with an email link, copy-email button, GitHub, and LinkedIn.
- **Downloadable resume** available directly from the home section.
- **Responsive layouts** for desktop, tablet, and mobile screens.
- **Accessibility support** including keyboard focus styles, a skip link, status announcements, and reduced-motion preferences.

## How the interactions work

CSS transforms open the project deck into a fan on hover and keyboard focus. React state tracks the selected project, and CSS animates each shuffle. A native HTML dialog displays the selected project over a blurred backdrop, keeps keyboard focus inside, and closes through Escape, its close button, or a click outside. The same shuffle and preview controls work on touchscreens. CSS sticky positioning layers the desktop project cards as the page scrolls. Intersection Observer reveals sections as they enter the viewport. Scroll events update the active navigation link and page progress indicator through `requestAnimationFrame`. Reduced-motion preferences remove animation transitions and stacking effects while keeping all project links available.

The roulette game uses the browser’s random-number API to select a wheel segment. The Clipboard API powers the copy-email button. These interactions use native browser APIs without an additional animation or game library.

## Featured projects

| Project | Overview |
| --- | --- |
| [PromptForge](https://github.com/Sujal00100/PromptForge-site) | AI prompt optimization, comparison, variations, and saved prompts |
| [Tournament Organiser](https://github.com/Sujal00100/Tournament-Organiser) | Tournament brackets, score reporting, and player rankings |
| [PromptForge Extension](https://github.com/Sujal00100/PromptForge-extension) | Prompt rewriting and comparison inside the browser |
| [DSA PrepMaster](https://github.com/Sujal00100/DSA-PrepMaster) | A 90-day practice roadmap with 150 curated problems |
| Prepwise | An AI-assisted recruitment platform, currently in development |

## Run locally

With Node.js and npm installed, run the following commands. This project was built using Node.js 22.

```sh
git clone https://github.com/Sujal00100/portfolio-site.git
cd portfolio-site
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Build and preview

```sh
npm run build
npm run preview
```

The build command checks TypeScript and creates the production site in `dist/`.

## Project structure

```text
portfolio-site/
├── public/
│   ├── favicon.svg
│   ├── sujal-portrait.jpeg
│   └── Sujal-Chouhan-Resume.pdf
├── src/
│   ├── main.tsx          # Components, content, and interactions
│   ├── style.css         # Base styles and shared components
│   ├── scroll.css        # Scrolling layout and motion foundations
│   └── artistic.css      # Dark theme, fan deck, and rounded project cards
├── index.html            # Page metadata and application entry
├── netlify.toml          # Static deployment configuration
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Deployment

The portfolio is hosted at [sujal00100.github.io/portfolio-site](https://sujal00100.github.io/portfolio-site/). The workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever changes are pushed to `main`. It uses Node.js 22 and builds with `/portfolio-site/` as the asset base path.

### Netlify alternative

Import the repository into Netlify. The included `netlify.toml` sets `npm run build` as the build command and `dist` as the publish directory.

The production build can also be served by another static host. Section navigation uses hash links, so it does not need server-side route rewrites.

## Connect

[GitHub](https://github.com/Sujal00100) · [LinkedIn](https://www.linkedin.com/in/sujal-chouhan-dcs027) · [Email](mailto:sujalchauhan78@gmail.com)
