# Portfolio Test & QA Report

**Target:** `http://localhost:4173` (Production build via `vite preview --host 0.0.0.0 --port 4173`)  
**Date:** 2026-12-27  
**Branch:** `redesign/portfolio-v2` (Backup: `backup/pre-redesign`)  

---

## 1. Root Cause of Previous Resume Download Failure

When testing `http://172.20.160.1:4173` earlier, Chrome displayed **"Check internet connection"** for `Subba-Narasimha-Reddy-Jampana-Resume.pdf` because the previous `vite preview` process had been started without `--host 0.0.0.0` (binding only to `127.0.0.1`) and was subsequently stopped, making `172.20.160.1:4173` unreachable.

**Fix Applied:**
- Centralized resume configuration in `src/data/resumeConfig.ts` (`url: ${import.meta.env.BASE_URL}resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf`, `fileName: Subba-Narasimha-Reddy-Jampana-Resume.pdf`, `fileSizeBytes: 140455`).
- Created reusable `ResumeDownload` component (`src/components/ResumeDownload.tsx`) using a native same-origin `<a href={resumeConfig.url} download={resumeConfig.fileName}>`.
- Verified `public/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf` and `dist/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf` match byte-for-byte (`SHA256: 20CD859A436E9EDE5F811A7CFF50BD96AF90455E1C0754B65B52DC8C45ADEBDA`, header `%PDF-1.5`).
- Started preview server with `--host 0.0.0.0 --port 4173` for LAN/localhost access.

---

## 2. Feature & Button Test Matrix

| Feature | Expected Behaviour | Actual Behaviour | Tested Environment | Status | Evidence / Limitation |
| --- | --- | --- | --- | --- | --- |
| Production Build (`npm run build`) | Builds `dist/` cleanly with PDF & assets | Built in 8.79s, exit code 0 | Windows PowerShell / Vite 5.4.10 | PASS | `dist/index.html`, `dist/resume/*.pdf` |
| Built PDF Integrity | `dist` PDF matches `public` PDF & starts with `%PDF-` | SHA256 identical (`20CD859A...`), `%PDF-1.5`, 140,455 bytes | Windows PowerShell | PASS | Verified via `Get-FileHash` & byte check |
| Navbar Resume Download | Downloads `Subba-Narasimha-Reddy-Jampana-Resume.pdf` | Downloaded 140,455 bytes, `application/pdf`, SHA256 match | Chromium Webview (`1280x800`) | PASS | `Subba-Narasimha-Reddy-Jampana-Resume_1.pdf` |
| Hero Download Resume | Downloads `Subba-Narasimha-Reddy-Jampana-Resume.pdf` | Downloaded 140,455 bytes, `application/pdf`, SHA256 match | Chromium Webview (`1280x800`) | PASS | `Subba-Narasimha-Reddy-Jampana-Resume_2.pdf` |
| Resume Section Download PDF | Downloads `Subba-Narasimha-Reddy-Jampana-Resume.pdf` | Downloaded 140,455 bytes, `application/pdf`, SHA256 match | Chromium Webview (`1280x800`) | PASS | `Subba-Narasimha-Reddy-Jampana-Resume_3.pdf` |
| Direct PDF Endpoint | `/resume/Subba-Narasimha-Reddy-Jampana-Resume.pdf` returns HTTP 200 | Returned HTTP `200`, `content-type: application/pdf`, `140455` bytes | Chromium Webview | PASS | Network request log |
| View Resume Dialog | Opens accessible dialog with Open in New Tab & Download PDF; closes on `Escape` | Dialog opened and closed on `Escape` | Chromium Webview (`1280x800`) | PASS | Inline `<object>` shows fallback in Electron webview (no built-in PDF plugin) |
| Theme Toggle & Persistence | Switches Light/Dark and persists across reload | Switched cleanly and persisted across `page.reload()` | Chromium Webview (`1280x800`) | PASS | `localStorage` key `portfolio-theme` |
| Me Store Case Study Modal | Opens 11-section case study + architecture diagram; closes on `Escape` | Opened and closed via `Escape` | Chromium Webview (`1280x800`) | PASS | Verified DOM & visual |
| Project Screenshot Enlarge | Opens full screenshot lightbox; closes on `Escape` | Lightbox opened and closed via `Escape` | Chromium Webview (`1280x800`) | PASS | Verified DOM |
| AI Code Converter Live Test | Python -> Rust transpile on `code-converter-nj.web.app` | Produced Rust output in `TARGET_OUTPUT` editor | Chromium Webview (`1280x800`) | PASS | Saved screenshot in `public/images/projects/code-converter.png` |
| BMart Live Storefront | Loads product catalog, cart drawer, WhatsApp checkout | Loaded HTTP 200, 0 console errors | Chromium Webview (`1280x800`) | PASS | Saved screenshot in `public/images/projects/bmart.png` |
| NPTEL IoT Cert Link | Publicly accessible credential link | Redirected to `accounts.google.com` | Chromium Webview | BLOCKED | Google Drive sharing permissions appear restricted; requires sign-in |
| Generative AI Tools Cert Link | Accessible credential link | Loaded HTTP 200 (`certificate gen ai tools.pdf`) | Chromium Webview | PASS | Tested in browser profile with active Google session |
| MongoDB Credly Badge Link | Publicly accessible credential link | Loaded HTTP 200 (`MongoDB Associate Developer - Credly`) | Chromium Webview (unauthenticated) | PASS | Publicly visible |
| Copy Email (`Contact`) | Copies `narasimhajampana12@gmail.com` and shows `Email Copied` | Updated button text to `Email Copied` | Chromium Webview (`1280x800`) | PASS | Clipboard + fallback implemented |
| Mobile Hamburger Menu | Opens and closes via button & `Escape` | Opened and closed cleanly | Chromium Emulation (`375x812`) | PASS | `aria-expanded` toggled |
| Responsive Overflow (`320, 375, 768, 1280, 1440`) | No horizontal scrolling | `maxRight <= viewportWidth`, no horizontal scroll at any tested width | Chromium Emulation | PASS | Re-verified `768x1024` (`maxHeaderRight: 728.8px`, `scrolledHorizontally: false`) |
| Scroll Spy (`#projects`, `#skills`, `#education`, `#contact`) | Active nav matches visible section | `aria-current="page"` updates accurately on scroll | Chromium Webview (`1280x800`) | PASS | Re-verified `#skills` (`aria-current="page"` -> `Skills`) |
| Console Errors | Zero runtime console errors | `0` console errors across all tested steps | Chromium Webview | PASS | Browser HUD |

---

## 3. Remaining Limitations & Recommendations

1. **NPTEL IoT Google Drive Link (`1hnyxxJ6ocFI8vaXLJ0FetJzC4kOD-V18`)**: Redirected to `accounts.google.com` when accessed without authentication. Update the Google Drive file sharing setting to **"Anyone with the link can view"** so recruiters can open it without signing in.
2. **Physical Mobile Device & Lighthouse CLI**: Mobile checks were run using Chromium viewport emulation (`320px`, `375px`, `768px`), not a physical iOS/Android phone. Lighthouse CLI scores were not executed in this environment.
3. **Inline PDF Preview in Embedded Webviews**: Electron/headless webviews without a native PDF plugin display the fallback ("Open in New Tab" / "Download PDF") inside `<object>`, which is handled gracefully.
4. **Pre-existing UI Lint Items**: `src/components/ui/command.tsx` and `src/components/ui/textarea.tsx` (untouched shadcn/ui primitives) contain two pre-existing `@typescript-eslint/no-empty-object-type` lint errors.
