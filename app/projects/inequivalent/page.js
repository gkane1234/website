import { timeline } from '../../data/projects'

const entry = timeline.find((item) => item.id === 'inequivalent')

export const metadata = {
  title: 'Inequivalent Expression Solver',
  description:
    'General combinatorial engine enumerating algebraically inequivalent expressions for arbitrary n variables over +, −, ×, ÷ at ~250M expressions/sec.',
}

export default function InequivalentProject() {
  return (
    <div className="embed-page embed-page-dark">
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
        src="https://inequivalent-web.vercel.app/comsearch.html"
        title="ComSearch Solver"
        className="project-embed-frame project-embed-frame-dark"
        allow="clipboard-write"
      />
    </div>
  )
}
