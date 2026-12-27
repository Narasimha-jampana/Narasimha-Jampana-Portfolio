# Firebase Hosting Deployment Guide

This guide covers building, previewing, and deploying the portfolio to the existing Firebase Hosting site: **https://narasimha-jampana.web.app/**.

> **Important:** Do not deploy without verifying the local production build and preview first.

## 1. Local Development

```bash
npm install
npm run dev
```

## 2. Production Build

```bash
npm run build
```

Verify that the build output includes:
- `dist/index.html`
- `dist/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf` (140,455 bytes)
- `dist/images/projects/me-store.png`
- `dist/images/projects/code-converter.png`
- `dist/images/projects/bmart.png`
- `dist/photos/profile-portrait.jpg`
- `dist/og-image.png`
- `dist/robots.txt`
- `dist/sitemap.xml`

## 3. Local Production Preview

Run with `--host 0.0.0.0` if testing from another device on the same LAN (e.g. mobile phone or LAN IP):

```bash
npm run preview -- --host 0.0.0.0 --port 4173
```

## 4. Verify Firebase Project

Confirm `.firebaserc` and `firebase.json` target the existing site `narasimha-jampana`:

```bash
npx firebase-tools projects:list
npx firebase-tools use
```

Expected project/site: `narasimha-jampana`.

## 5. Deploy to Firebase Hosting

Only run after explicit approval:

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## 6. Post-Deployment Verification Checklist

1. Open `https://narasimha-jampana.web.app/` in desktop and mobile browsers.
2. Confirm **Light Mode** loads by default and **Dark Mode** toggle persists across reload.
3. Click **Resume** (Navbar), **Download Resume** (Hero), and **Download PDF** (Resume section) and confirm `Subba-Narasimha-Reddy-Jampana-Resume.pdf` downloads cleanly (`HTTP 200`, `Content-Type: application/pdf`).
4. Click **View Resume** and test **Open in New Tab**.
5. Test **Explore Live Store**, **Source Code**, and **Case Study** on Me Store, plus **Live Demo** and **View Details** on AI Code Converter and BMart Supermarket.
6. Test **Email Me** and **Copy Email** (`narasimhajampana12@gmail.com`).
7. Verify `https://narasimha-jampana.web.app/og-image.png`, `/robots.txt`, and `/sitemap.xml` return `HTTP 200`.
