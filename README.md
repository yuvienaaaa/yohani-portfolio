# Yohani Yuviena Sianipar — Portfolio

A responsive personal portfolio built with React + Vite. It is designed to be deployed directly to Vercel without an API or backend.

## Included

- Responsive single-page portfolio
- About, projects, experience, skills, achievements, and contact sections
- Mobile navigation
- Interactive project modal
- Custom CSS design
- Local SVG profile illustration (no external image API)
- Ready for Vercel

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Deploy to Vercel

### Option 1 — Vercel Dashboard

1. Create a GitHub repository and upload this project.
2. Go to Vercel and import the GitHub repository.
3. Vercel will detect Vite automatically.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts.

## Personalize

Main content is in `src/main.jsx`.

Replace:
- Project descriptions / links
- Experience
- Skills
- Contact links

The profile visual is `public/profile.svg`. Replace it with a real photo named `profile.jpg` if preferred, then update the image path in `src/main.jsx`.
