# Subba Narasimha Reddy Jampana — Portfolio

Personal portfolio and digital resume for **Subba Narasimha Reddy Jampana**, Full Stack Developer working with Python, React.js, FastAPI, PostgreSQL, and Firebase.

**Live Website:** [https://narasimha-jampana1.web.app/](https://narasimha-jampana1.web.app/)

---

## Overview

This portfolio is designed for technical recruiters, engineering hiring managers, and software teams to quickly review:

- **Featured Projects** with live demos, source code links, browser-framed screenshots, and an interactive **Me Store** engineering case study.
- **Technical Skills** organized by programming languages, frontend, backend, databases, cloud/auth, Python libraries, and developer tools.
- **Education & Coursework** timeline (B.Tech CSE AI & ML at RGMCET, Diploma in CSE, SSC).
- **Certifications & Coding Profiles** (GitHub, LinkedIn, LeetCode, HackerRank).
- **Resume** with on-demand PDF preview and reliable same-origin PDF download.
- **Contact** with direct email (`mailto:`) and clipboard copy with fallback support.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS (Light-default and persisted Dark themes)
- **Icons:** Lucide React
- **Hosting:** Firebase Hosting (`narasimha-jampana1`)

---

## Project Structure

```text
├── public/
│   ├── images/projects/        # Application screenshots (Me Store, AI Code Converter, BMart)
│   ├── photos/                 # Profile portrait
│   ├── resume/                 # Downloadable resume PDF
│   ├── og-image.png            # 1200x630 Open Graph social preview image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # UI sections, Navbar, ThemeToggle, ResumeDownload, Case Study modal
│   ├── data/                   # Centralized portfolio content (profile, projects, skills, education, etc.)
│   ├── pages/                  # Route pages (Index, NotFound)
│   ├── App.tsx
│   ├── index.css               # Light/Dark CSS design tokens
│   └── main.tsx
├── firebase.json               # Firebase Hosting config & cache headers
├── .firebaserc                 # Firebase project alias (narasimha-jampana1)
├── DEPLOYMENT.md               # Build & Firebase deployment guide
└── TEST-REPORT.md              # QA, responsive, and PDF download verification report
```

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Local Preview

```bash
npm run lint
npm run build
npm run preview -- --host 0.0.0.0 --port 4173
```

---

## Updating Portfolio Content

All portfolio content is centralized in `src/data/`:

- `src/data/profile.ts` — Name, role, bio, email, location, portrait path
- `src/data/resumeConfig.ts` — Resume filename, URL, and file size
- `src/data/projects.ts` — Featured projects, screenshots, live/GitHub links, case studies
- `src/data/skills.ts` — Technical skill categories
- `src/data/education.ts` — Education timeline and academic coursework
- `src/data/certifications.ts` — Certifications and credential links
- `src/data/socialLinks.ts` — GitHub, LinkedIn, LeetCode, HackerRank, and Email links

To update the downloadable resume PDF:
1. Replace `public/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf`.
2. Update `fileSizeBytes` and `fileSizeLabel` in `src/data/resumeConfig.ts` if needed.

---

## Firebase Hosting Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full checklist.

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting --project narasimha-jampana1
```
