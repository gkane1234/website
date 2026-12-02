import { timeline } from '../../data/projects'

const entry = timeline.find((item) => item.id === 'worksheet')

export const metadata = {
  title: 'Gmath — Adaptive Math Worksheet Generator',
  description:
    'Full-stack Next.js and Python/FastAPI math worksheet platform across 615 problem types (Grade 6–Calculus) with an autonomous eval-driven agentic QA workflow.',
}

export default function GmathProject() {
  return (
    <div className="embed-page">
      <div className="embed-intro">
        <p>
          <span className="embed-year">{entry.year}</span>
          {entry.summary}
        </p>
        <a
          className="embed-repo-link"
          href={entry.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </div>
      <iframe
        src="https://elementary-math.vercel.app"
        title="Gmath — Adaptive Math Worksheet Generator"
        className="project-embed-frame"
        allow="clipboard-write"
      />
    </div>
  )
}
