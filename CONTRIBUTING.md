# Contributing to Pathogen Atlas

Thank you for your interest in improving Pathogen Atlas. Contributions that raise scientific accuracy, accessibility, performance, documentation quality, or code clarity are especially welcome.

This is an educational project. It is **not** a substitute for clinical advice or formal medical training. Prefer evidence-based wording and cite reliable sources when you change scientific content.

## Code of conduct

By participating, you agree to uphold our [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- Fix bugs or improve accessibility and performance
- Improve lesson content, pathogen metadata, or references
- Add or refine documentation and screenshots
- Report issues with clear reproduction steps

Please open an issue before large features or architectural changes so we can align on scope.

## Development setup

Requirements:

- Node.js 18 or later (Node 20+ recommended)
- npm 9 or later

```bash
git clone https://github.com/buildwahab/pathogen-atlas.git
cd pathogen-atlas/app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands (run from `app/`):

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

Optional model optimization scripts live in `scripts/` at the repository root and expect dependencies installed under `app/`.

## Project layout

- `app/` — Next.js application (run all npm commands here)
- `app/public/assets/` — Static GLB models and WebP images (served at `/assets/...`)
- `app/data/pathogens.ts` — Pathogen metadata catalog
- `docs/virus-data/` — Markdown lesson sources
- `docs/design-system.md` — Visual and interaction direction
- `scripts/` — Optional glTF optimization helpers

Do not introduce a second assets directory. Keep static files under `app/public/assets` only.

## Content changes

When you change scientific or educational content:

1. Update `app/data/pathogens.ts` if metadata, facts, or model paths change.
2. Update the matching file under `docs/virus-data/` for lesson prose.
3. Prefer primary literature, reviews, or established public-health sources for claims.
4. Keep wording accessible to non-specialists without oversimplifying.

## Pull request process

1. Fork the repository and create a focused branch from `main`.
2. Match existing TypeScript, React, and CSS patterns.
3. Keep the change set scoped; avoid unrelated refactors.
4. From `app/`, run:

   ```bash
   npm run lint
   npm run build
   ```

5. Open a pull request using the PR template. Include:
   - Motivation and summary
   - Screenshots or recordings for UI changes
   - Notes on asset pipeline steps if models or images changed
   - Linked issues when applicable

## Issue reports

Use the issue templates when possible:

- **Bug report** — what broke, expected vs actual behavior, steps, environment
- **Feature request** — problem, proposed approach, alternatives considered

Security issues should follow [SECURITY.md](SECURITY.md) instead of public issues.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
