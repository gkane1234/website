import { timeline } from '../../data/projects'

const entry = timeline.find((item) => item.id === 'nbody')

export const metadata = {
  title: 'GravityChunk — Compute Shader Barnes–Hut N-Body',
  description:
    'GPU-only Barnes–Hut N-body simulator across 18 hand-written GLSL compute shaders with Java/LWJGL and GPU memory/throughput optimizations.',
}

export default function GravityProject() {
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
        src="/gravity/index.html"
        title="GravityChunk"
        className="project-embed-frame project-embed-frame-dark"
        allow="clipboard-write"
      />
    </div>
  )
}
