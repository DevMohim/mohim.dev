# Muhammad Mohiuddin Biswas — Portfolio

Personal portfolio site for **Muhammad Mohiuddin Biswas**, Full-Stack Developer (Next.js, React, Node.js, TypeScript). A single-page portfolio with a hero, about, skills, projects, resume, and contact section, plus a dedicated one-page resume and per-project detail pages.

**Live:** [https://mohim-dev.vercel.app/](https://mohim-dev.vercel.app/)

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) — App Router, Turbopack |
| UI | React 19 + TypeScript 5 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`) |
| Icons | lucide-react |
| Fonts | Poppins through [`next/font/google`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) |
| Linting | ESLint (`eslint-config-next`) |
| Hosting | Vercel |

## Features

- **Single-page layout** — hero → about → skills → projects → resume → contact, with smooth-scroll anchor navigation in the navbar.
- **Dark / light theme** — persisted in `localStorage` (`portfolio-theme`) and applied by an inline script before hydration, so there is no theme flash. The theme syncs across browser tabs.
- **Resume page (`/FullResume`)** — classic single-column CV, typeset to fit **one A4 page**. Print styles emit light ink on white paper even while the site is in dark mode, and hide the navbar/footer. Use your browser's **Print → Save as PDF** to export a matching PDF.
- **Project detail pages (`/ProjectDetails?id=N`)** — case-study view for each project with screenshot, tech stack, overview, key challenges, future enhancements, and links to the live demo and source code. Each has its own `title`/`description` metadata; unknown ids return a styled 404.
- **Working contact form** — validates input, then opens the visitor's email client with the subject and body pre-filled (no backend, no third party), with copy-to-clipboard and re-open fallbacks.
- **Download CV** buttons in the navbar, hero, and resume sections serve `public/resume.pdf`.
- **Responsive** down to mobile (390 px verified, no horizontal overflow) and `print:hidden` chrome for clean printing.

## Getting Started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build   # type-check + optimize
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, theme, navbar/footer
│   ├── page.tsx                # Home page (renders HomePage)
│   ├── globals.css             # Tailwind + theme tokens + resume print styles
│   ├── FullResume/page.tsx     # /FullResume route
│   └── ProjectDetails/page.tsx # /ProjectDetails route (server component, ?id=)
├── components/
│   ├── HomePage.tsx            # Section composition
│   ├── Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx
│   ├── Projects.tsx  Resume.tsx  Contact.tsx  Footer.tsx
│   └── FullResume.tsx          # Resume design + contact/skill data
├── context/ThemeContext.tsx    # Theme provider (useSyncExternalStore)
├── data/projects.js            # Project content (title, tech, links, challenges…)
└── assets/                     # Hero and project images
public/
├── resume.pdf                  # Download CV target
└── profile.jpg                 # Profile photo
```

## Routes

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/` | Static | Single-page portfolio |
| `/FullResume` | Static | One-page printable resume |
| `/ProjectDetails?id=1..3` | Dynamic | Project case study |
| anything else | 404 | Built-in not-found page |

> There is **no** Pages Router code — all routes live under `src/app/`. Adding a file under `src/pages/` that matches an existing App Router path will fail the build with a route conflict.

## Editing Content

| What | Where |
| --- | --- |
| Name, role, tagline, contact line | `src/components/Hero.tsx`, `src/components/FullResume.tsx` |
| About / experience copy | `src/components/About.tsx`, `src/components/Resume.tsx` |
| Skill categories | `src/components/Skills.tsx` |
| Projects (title, tech, links, challenges) | `src/data/projects.js` |
| Project images | `src/assets/projectsImage/` |
| Email / WhatsApp / social links | `src/components/Contact.tsx`, `src/components/Footer.tsx` |
| Site title & meta description | `src/app/layout.tsx` |
| Downloadable PDF | `public/resume.pdf` |

After changing the resume page design, regenerate `public/resume.pdf` by printing `/FullResume` (Print → Save as PDF, A4, background graphics on) so the download matches the page.

## Deploy on Vercel

Push to a Git repository and import it on [Vercel](https://vercel.com/new) — no extra configuration is needed (Turbopack and Tailwind v4 are wired up in `next.config.ts`).

See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for other platforms.
