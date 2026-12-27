# Subba Narasimha Reddy Jampana — Portfolio

Personal portfolio and digital resume for **Subba Narasimha Reddy Jampana**, Full Stack Developer (Python, React.js, FastAPI, PostgreSQL, Firebase).

Live Website: [https://narasimha-jampana.web.app/](https://narasimha-jampana.web.app/)

## Tech Stack

- **Framework:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS (Light & Dark themes)
- **Icons:** Lucide React
- **Hosting:** Firebase Hosting (`narasimha-jampana`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Updating Portfolio Content

All portfolio data is centralized in `src/data/`:

- `src/data/profile.ts` — Name, role, bio, email, location, resume path, portrait path
- `src/data/projects.ts` — Featured projects, screenshots, live/GitHub links, case studies
- `src/data/skills.ts` — Technical skill categories and project references
- `src/data/education.ts` — Education timeline and academic coursework
- `src/data/certifications.ts` — Certifications and credential links
- `src/data/socialLinks.ts` — GitHub, LinkedIn, LeetCode, HackerRank, and Email links

To update the downloadable resume:
1. Replace `public/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf` with the new PDF.
2. Keep the filename or update `resumePath` / `resumeDownloadName` in `src/data/profile.ts`.

## Firebase Hosting Deployment

Do **not** deploy without reviewing the local `npm run build` and `npm run preview` output first.

```bash
npm run build
npx firebase-tools deploy --only hosting
```
