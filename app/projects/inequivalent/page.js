import { timeline } from '../../data/projects'

const entry = timeline.find((item) => item.id === 'inequivalent')

export const metadata = {
  title: 'Inequivalent Expression Solver',
  description:
    'Combinatorial engine enumerating algebraically inequivalent expressions for 24-game and Countdown puzzles up to 8 inputs.',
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
