# OpenGRC – Frontend UI/UX Documentation

Standalone static documentation site for the OpenGRC Frontend UI/UX review prototype, including production coverage mapping, the approved Django 5.2 + Django Templates + HTMX + Bootstrap 5 transition plan, pending architecture decisions, and stakeholder UI review points.

> **Note:** This repository is a static documentation website built with React 19, Vite 8, and Tailwind CSS v4. It requires **no backend**, **no database**, and **no environment variables**.

## Requirements

- **Node.js:** `22.x` (recommended; see `.nvmrc` — Vite 8 requires `>=20.19.0` or `>=22.12.0`)
- **Package manager:** `npm` (v10+)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification Commands

```bash
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production build into dist/
npm run preview  # Preview the production dist/ build locally
```

## Deploy to Vercel

This project includes a ready-to-use `vercel.json` and `.nvmrc`.

### Recommended Vercel Project Settings

| Setting | Value |
| --- | --- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `./` (repo root) |
| **Node.js Version** | `22.x` |
| **Install Command** | `npm install` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Environment Variables** | None required |

### Deploy Steps

1. Push the cleaned project files to your GitHub repository.
2. Go to [Vercel](https://vercel.com/) → **Add New Project** → import the repository.
3. Confirm the settings above (auto-detected from `vercel.json`).
4. Click **Deploy**.

### Optional Pre-Push Cleanup

- `public/assets/aistudio/`: Contains reference PDF/image attachments uploaded during drafting. They are **not** referenced by the site and can be deleted before pushing to a public repository so raw review files are not published inside `dist/`.
- `bun.lock`: Safe to remove if you deploy exclusively with `npm` (`vercel.json` already specifies `npm install` to prevent lockfile mismatch). Run `npm install` once locally to generate a clean `package-lock.json` if desired.
- `.env.example`: Not required for this static documentation site (no API keys are used).

## Project Structure

```text
├── index.html                    # HTML entry point & Google Fonts (Plus Jakarta Sans, JetBrains Mono)
├── package.json                  # Cleaned dependencies & Node engine constraint
├── vercel.json                   # Vercel Vite build & SPA rewrite configuration
├── .nvmrc                        # Pins Node.js 22
├── vite.config.ts                # Vite + React + Tailwind v4 configuration
├── tsconfig.json                 # TypeScript configuration
└── src/
    ├── main.tsx                  # React root mount
    ├── index.css                 # Tailwind v4 import, font theme, and print stylesheet
    ├── App.tsx                   # Single-column editorial documentation layout
    ├── components/
    │   └── DocPrimitives.tsx     # Reusable tables, headers, badges, and callouts
    └── data/
        └── docData.ts            # Structured documentation content & matrices
```

## Troubleshooting Common Vercel Issues

- **Unsupported Node version error:** In Vercel **Settings → General → Node.js Version**, select **22.x** and redeploy.
- **TypeScript or build failure:** Run `npm run lint && npm run build` locally to catch any syntax/type issue before pushing.
- **Missing styles or font loading issues:** Ensure `src/index.css` contains `@import "tailwindcss";` and that `index.html` is in the repository root.
- **404 on refresh:** Handled automatically by the rewrite rule in `vercel.json`.

## Print / Save as PDF

Use the **Print / Save as PDF** button in the top header of the rendered documentation page. Screen-only controls are hidden automatically via `@media print` rules in `src/index.css`.
