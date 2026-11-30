# Gabriel Kane — Portfolio

Personal portfolio site for **Gabriel Kane** (MIT B.S. Mathematics & Music). One chronological list of work — recent projects and earlier teaching — plus skills and contact. Built with [Next.js](https://nextjs.org/) and deployed on [Vercel](https://vercel.com/).

## What’s here

- **Home** — objective, work by end year with projects before experiences, and skills
- **Project pages** — the worksheet generator and expression solver (embedded from their Vercel apps), and GravityChunk (embedded from `gkane1234/gravity` `website/`, the same folder Vercel project `gravity-website` deploys)

Work entries, skills, and contact details live in [`app/data/projects.js`](./app/data/projects.js).

### Work

| When | What |
| --- | --- |
| 2026 | [Elementary Math Worksheet Generator](./app/projects/elementary-math) |
| 2025 – 2026 | [Compute Shader Barnes–Hut N-Body (GravityChunk)](./app/projects/gravity) |
| 2024 – 2026 | [Inequivalent Expression Solver](./app/projects/inequivalent) |
| 2026 | Maternal Health Analytics (Well on Their Way) — listed on the home timeline without a case-study link until shareable data is ready |
| 2024 – 2026 | Private instruction in calculus and statistics |
| 2025 | Encore |
| 2021 – 2024 | Mathematics faculty, Cambridge School of Weston |
| 2021 | MIT, B.S. Mathematics and Music |

Well on Their Way stays on the timeline with skills, but the case-study page is unlinked until real dashboard and map exports are ready.

## Stack

- **Next.js 14** (App Router) + React 18
- Static/content-driven pages under `app/`
- Hosted on Vercel

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). While that dev server is running, open [http://localhost:3000/dev/resumes](http://localhost:3000/dev/resumes) to edit coding or teaching wording. Blank fields keep the website text. Teaching uses the coding wording when its field is blank.

```bash
npm run resumes
```

That writes `public/gabriel-kane-coding.pdf` and `public/gabriel-kane-teaching.pdf`. The page is omitted from production builds.

```bash
npm run build   # production build
npm start       # serve the production build
```

## Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com/). Next.js is auto-detected; no special build config is required for a basic deploy.
