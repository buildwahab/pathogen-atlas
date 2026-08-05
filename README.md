# Pathogen Atlas

[![CI](https://github.com/buildwahab/pathogen-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/buildwahab/pathogen-atlas/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Pathogen Atlas is an interactive educational web application for exploring viruses through optimized 3D models, structured scientific summaries, and focused study tools. It presents pathogens as museum-style specimens—accurate enough for learning, approachable enough for curious browsers.

> **Live demo:** [https://pathogen-atlas.vercel.app](https://pathogen-atlas.vercel.app)

This project is built for curious minds and evidence-led learning. **It is not a substitute for clinical advice or formal medical training.**

## Features

- **Explore home** — Collection of eight pathogens, overview stats, key facts, and learning-module cards (electron microscopy, infection process, genome structure, transmission, timeline, global impact)
- **Interactive 3D viewer** — Orbit/zoom controls, X-Ray material mode, loading and error states, idle model preloading
- **Detailed lessons** — Per-pathogen pages with overview, classification, structure, disease information, discovery timeline, interesting facts, references, and an embedded 3D viewer
- **Compare** — Select two pathogens, view dual 3D models, and scan a side-by-side characteristic table
- **Discovery timeline** — Chronological list of pathogens by discovery year
- **Library** — Grid browse of all specimens with links into lessons
- **Quiz setup** — UI to choose focus pathogen, difficulty, and question count (quiz session flow is not fully implemented yet)
- **Notes** — Placeholder study-aids page with links into lessons and the library
- **Responsive layout** — Desktop rail navigation, mobile drawer, and breakpoints tuned for phones through large monitors

### Included pathogens

SARS-CoV-2, Influenza A, HIV-1, Ebola Virus, Rabies Virus, Adenovirus, Bacteriophage T4, Human Papillomavirus

## Screenshots

Add screenshots under `docs/screenshots/` and update the paths below.

| View | Preview |
|------|---------|
| Explore home | ![Explore home](docs/screenshots/home.png) |
| 3D specimen viewer | ![3D viewer](docs/screenshots/viewer.png) |
| Compare mode | ![Compare](docs/screenshots/compare.png) |
| Pathogen lesson | ![Lesson](docs/screenshots/lesson.png) |
| Discovery timeline | ![Timeline](docs/screenshots/timeline.png) |

## Technology stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js](https://nextjs.org/) 15 (App Router) |
| UI | React 19, TypeScript, Tailwind CSS, custom CSS |
| 3D | Three.js, React Three Fiber, Drei |
| Assets | GLB models, WebP images in `app/public/assets` (served at `/assets/...`) |
| Model tooling | `@gltf-transform/cli` (optional optimization scripts) |
| Lint | ESLint with `eslint-config-next` |

## Project structure

```text
Pathogen Atlas/
├── app/                      # Next.js application (run commands from here)
│   ├── app/                  # Routes and global styles
│   │   ├── page.tsx          # Explore home
│   │   ├── compare/          # Side-by-side compare
│   │   ├── library/          # Specimen library
│   │   ├── notes/            # Notes placeholder
│   │   ├── quiz/             # Quiz setup
│   │   ├── timeline/         # Discovery timeline
│   │   └── pathogen/[slug]/ # Detailed lessons
│   ├── components/
│   │   ├── 3d/               # Model viewer stack
│   │   └── lesson/           # Lesson section components
│   ├── data/pathogens.ts     # Pathogen metadata catalog
│   ├── lib/                  # Lesson content loading
│   └── public/
│       └── assets/           # Sole static-asset source of truth
│           ├── models/       # Optimized GLB files
│           └── images/       # Renders and educational WebP sets
├── docs/
│   ├── design-system.md
│   ├── roadmap/
│   └── virus-data/           # Markdown lesson sources
├── prompts/                  # Generation / workflow prompts
├── scripts/                  # Model optimization shell scripts
└── README.md
```

Static assets live only under `app/public/assets` and are served by Next.js at `/assets/...` (for example `/assets/models/sars-cov-2.glb` and `/assets/images/renders/sars-cov-2.webp`).

## Requirements

- Node.js 18 or later (Node 20+ recommended)
- npm 9 or later

## Installation

```bash
git clone https://github.com/buildwahab/pathogen-atlas.git
cd pathogen-atlas/app
npm install
```

Static models and images ship inside `app/public/assets`. After install, files under `/assets/models` and `/assets/images` resolve automatically in development and production.

## Local development

```bash
cd app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

Optional model optimization (from repository root, requires CLI deps installed in `app`):

```bash
./scripts/optimize-all-models.sh
```

## Production build

```bash
cd app
npm run lint
npm run build
npm run start
```

Static pathogen routes are generated at build time via `generateStaticParams` for each slug under `/pathogen/[slug]`.

CI runs lint and build on every push and pull request to `main` (see [`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

## Deployment

### Vercel (recommended)

The live deployment is available at **[https://pathogen-atlas.vercel.app](https://pathogen-atlas.vercel.app)**.

To deploy your own instance:

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Set the **Root Directory** to `app`.
4. Use the default Next.js build settings:
   - **Install:** `npm install`
   - **Build:** `npm run build`
   - **Output:** Next.js (automatic)
5. Confirm `app/public/assets` is present in the repo (models and images). Next.js serves them at `/assets/models` and `/assets/images`.
6. Deploy.

No environment variables are required for the current v1 feature set.

## Browser compatibility

- **Recommended:** Latest Chrome, Edge, Firefox, or Safari (desktop and mobile)
- **3D:** Requires WebGL. Performance depends on GPU and model size
- **Layout:** Responsive from roughly 320px width upward; large-desktop layout is optimized separately from phone and tablet

## Accessibility

- Semantic landmarks and labeled navigation (rail, section nav, dialogs)
- Focus-visible styles on interactive controls
- Keyboard support for the mobile nav (Escape to close) and image lightbox
- `aria-label` / `aria-pressed` usage on primary controls (pathogen selection, view mode, expand)
- Reduced-motion preferences respected for selected transitions and animations
- Touch targets enlarged on small screens where practical

Further audit and screen-reader polish remain welcome contributions.

## Roadmap

### Completed (v1)

- [x] Explore home with eight-pathogen collection
- [x] Interactive 3D viewer with X-Ray mode
- [x] Overview and key-fact panels
- [x] Educational image modules and lightbox
- [x] Detailed lesson pages from markdown sources
- [x] Compare mode with dual viewers and table
- [x] Discovery timeline
- [x] Specimen library
- [x] Responsive desktop and mobile layouts
- [x] Optimized GLB models and WebP assets

### Planned

- [ ] Full quiz question engine and scoring
- [ ] Persistent personal notes
- [ ] Working global search (`⌘K` UI is present as a control placeholder)
- [ ] Infection / process animations
- [ ] Exploded or structure-annotated protein views
- [ ] AR / VR experiments
- [ ] Broader taxa (bacteria, fungi) beyond the current virus set

## Contributing

Contributions that improve accuracy, accessibility, performance, or documentation are welcome.

Please read:

- [CONTRIBUTING.md](CONTRIBUTING.md) — setup, workflow, and content guidelines
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards
- [SECURITY.md](SECURITY.md) — private vulnerability reporting

Quick start for pull requests:

1. Fork the repository and create a feature branch.
2. Keep changes focused; match existing TypeScript, React, and CSS patterns.
3. Prefer evidence-based scientific wording; update both `app/data/pathogens.ts` and `docs/virus-data/` when content changes.
4. Run `npm run lint` and `npm run build` from `app/` before opening a pull request.
5. Describe the motivation, screenshots for UI changes, and any asset pipeline steps in the PR.

For design direction, see `docs/design-system.md`.

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgements

- Pathogen lesson drafts and reference notes in `docs/virus-data/`
- 3D and illustration prompts in `prompts/` used during asset production
- [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber), and [Drei](https://github.com/pmndrs/drei)
- [Next.js](https://nextjs.org/) and the broader open-source React ecosystem
