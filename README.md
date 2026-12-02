# Gabriel Kane — Portfolio

Personal portfolio and print-ready resume generator for **Gabriel Kane** (MIT B.S. Mathematics & Music '21), deployed at [gabriel-kane.com](https://gabriel-kane.com).

## What’s here

- **Home** — Featured projects (Gmath, GravityChunk, Inequivalent Expression Solver), experience & education, skills, and direct PDF resume links.
- **Project pages** — Live embeds for [Gmath](./app/projects/gmath), [GravityChunk](./app/projects/gravity), and [Inequivalent Expression Solver](./app/projects/inequivalent), each paired with a GitHub link.
- **Resume generator** — Single source of truth in [`app/data/projects.js`](./app/data/projects.js) + [`app/data/resume-overrides.json`](./app/data/resume-overrides.json), rendered to `public/gabriel-kane-coding.pdf` and `public/gabriel-kane-teaching.pdf` via `npm run resumes`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). While the dev server is running:

- Open `/dev/resumes` to edit role-specific resume overrides (omitted from production builds).
- Run `npm run resumes` to regenerate both PDF resumes under `public/`.

```bash
npm run build
npm start
```

## License

[MIT](LICENSE)
