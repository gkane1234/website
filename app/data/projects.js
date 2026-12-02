// Newest end year first. Within one end year, projects come before
// experiences, then education. Within a group, a later start year comes first.
// coding / teaching are resume relevance scores: 2 leads, 1 is included, 0 is omitted.
export const timeline = [
  {
    id: 'worksheet',
    year: '2026',
    title: 'Gmath — Adaptive Math Worksheet Generator',
    summary:
      'Full-stack Next.js and Python/FastAPI platform generating printable worksheets across 615 problem types (Grade 6 through Calculus) on a continuous difficulty scale, with KaTeX/SVG rendering, Stripe billing, and an autonomous eval-driven agentic learning loop that continuously improves generators from human feedback.',
    tech: ['Next.js', 'Python', 'FastAPI', 'Agentic QA Loop', 'KaTeX', 'Stripe'],
    href: '/projects/gmath',
    linkLabel: 'Open Live App',
    repo: 'https://github.com/gkane1234/elementary_math',
    kind: 'project',
    coding: 2,
    teaching: 2,
  },
  {
    id: 'nbody',
    year: '2025 – 2026',
    title: 'GravityChunk — Compute Shader Barnes–Hut N-Body',
    summary:
      'GPU-only Barnes–Hut N-body simulator across 18 hand-written GLSL compute shaders (63-bit Morton codes, GPU radix sort, Karras binary radix tree, lock-based parallel merging, and dead-slot compaction) with a Java/LWJGL engine and custom OpenGL UI—running multi-million-body galaxy mergers at 140+ FPS and scaling to tens of millions of bodies (~10 FPS).',
    tech: ['GLSL Compute Shaders', 'OpenGL', 'Java', 'LWJGL', 'GPU Optimization'],
    href: '/projects/gravity',
    linkLabel: 'Open Overview',
    repo: 'https://github.com/gkane1234/gravity',
    kind: 'project',
    coding: 2,
    teaching: 1,
  },
  {
    id: 'inequivalent',
    year: '2024 – 2026',
    title: 'Inequivalent Expression Solver',
    summary:
      'General combinatorial engine in Java and JavaScript Web Workers enumerating algebraically inequivalent expressions for arbitrary n variables over +, −, ×, ÷ (generalizing target-number puzzles like 24-game and Countdown)—using streaming recursive DFS with zero-allocation misses to evaluate ~250M expressions/sec on consumer hardware, alongside an earlier bit-packed index (1.7 GB → 100 MB, 20 s → 100 ms load).',
    tech: ['Java', 'JavaScript', 'Web Workers', 'Python', 'Combinatorics'],
    href: '/projects/inequivalent',
    linkLabel: 'Open Live Solver',
    repo: 'https://github.com/gkane1234/Inequivalent',
    kind: 'project',
    coding: 2,
    teaching: 0,
  },
  {
    id: 'wotw',
    year: '2026',
    title: 'Maternal Health Analytics',
    context: 'Well on Their Way · Gulu, Uganda (Remote)',
    summary:
      'Built a repeatable Python/Pandas ETL pipeline and cleaned QGIS spatial boundaries to unify fragmented Excel health records for a maternal-health nonprofit in Gulu, Uganda; designed interactive Tableau and Google Sheets dashboards tracking village health team training coverage and district impact.',
    tech: ['Python', 'Pandas', 'QGIS', 'Tableau', 'Google Sheets'],
    kind: 'experience',
    teachingSection: 'project',
    coding: 2,
    teaching: 2,
  },
  {
    id: 'encore',
    year: '2025',
    title: 'Software Engineer (Contributor)',
    context: 'Encore (Early-Stage Startup Prototype)',
    summary:
      'Contributed full-stack features and bug fixes across a collaborative React, JavaScript, HTML, and SQL codebase via pull requests and code reviews, collaborating with the founder on product and schema design.',
    tech: ['SQL', 'React', 'JavaScript', 'HTML'],
    kind: 'experience',
    coding: 2,
    teaching: 0,
  },
  {
    id: 'private-instructor',
    year: '2024 – 2026',
    title: 'Private Instructor',
    summary:
      'One-on-one instruction in AP and college-level calculus, linear algebra, statistics, college computer science, and competition math (AMC).',
    tech: ['Calculus', 'Linear Algebra', 'Statistics', 'Computer Science'],
    kind: 'experience',
    coding: 1,
    teaching: 2,
  },
  {
    id: 'faculty',
    year: '2021 – 2024',
    title: 'Mathematics Faculty',
    context: 'Cambridge School of Weston · Weston, MA',
    summary:
      'Taught advanced high school mathematics across multiple levels, collaborated with faculty on curriculum design, and authored custom problem sets, assessments, and visualizations in LaTeX and Python.',
    tech: ['Curriculum Design', 'Mathematics', 'LaTeX', 'Python'],
    kind: 'experience',
    coding: 1,
    teaching: 2,
  },
  {
    id: 'mit',
    year: '2021',
    title: 'Massachusetts Institute of Technology',
    context: 'B.S. Mathematics and Music · Cambridge, MA',
    summary:
      'GPA 4.8 / 5.0. Coursework included probability and random variables, linear algebra, real analysis, differential equations, complex analysis, and Python programming.',
    tech: ['Mathematics', 'Music', 'Python'],
    kind: 'education',
    coding: 2,
    teaching: 2,
    org: 'Massachusetts Institute of Technology (MIT), Cambridge, MA',
    degree: 'Bachelor of Science (B.S.) in Mathematics and Music (Double Major), 2021',
    resumeBullets: [
      'GPA: 4.8 / 5.0',
      'Coursework: Probability & Random Variables, Linear Algebra, Real Analysis, Differential Equations, Complex Analysis, Python Programming.',
    ],
  },
]

export const primarySkills = [
  'Python',
  'Java',
  'JavaScript / TypeScript',
  'SQL',
  'GLSL Compute Shaders',
  'Next.js / React',
  'FastAPI',
  'Pandas',
  'OpenGL / LWJGL',
  'Tableau',
  'Git / GitHub Actions',
]

export const otherSkills = [
  'QGIS',
  'LaTeX / KaTeX',
  'Stripe',
  'Vercel',
  'Google Sheets',
  'Excel',
]

export const contact = {
  email: 'gkane@alum.mit.edu',
  github: 'https://github.com/gkane1234/',
  githubLabel: 'github.com/gkane1234',
  linkedin: 'https://www.linkedin.com/in/gabriel-kane',
  linkedinLabel: 'linkedin.com/in/gabriel-kane',
  location: 'Los Angeles, CA',
  objective:
    'MIT Mathematics graduate transitioning from mathematics education into software engineering—building full-stack web apps, GPU compute pipelines, combinatorial engines, and data systems.',
}
