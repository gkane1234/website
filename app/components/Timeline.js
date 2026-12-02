import Link from 'next/link'
import { timeline } from '../data/projects'

function TimelineActions({ item }) {
  if (!item.href && !item.repo) return null

  return (
    <div className="timeline-actions">
      {item.href ? (
        item.external || item.document ? (
          <a
            className="timeline-link"
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {item.linkLabel}
          </a>
        ) : (
          <Link className="timeline-link" href={item.href}>
            {item.linkLabel}
          </Link>
        )
      ) : null}
      {item.repo ? (
        <a
          className="timeline-link timeline-link-secondary"
          href={item.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      ) : null}
    </div>
  )
}

export default function Timeline({ kinds }) {
  const items = kinds ? timeline.filter((item) => kinds.includes(item.kind)) : timeline

  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.id} id={item.id}>
          <span className="timeline-year">{item.year}</span>
          <div>
            <h3>{item.title}</h3>
            {item.context ? (
              <p className="timeline-context">{item.context}</p>
            ) : null}
            <p className="timeline-summary">{item.summary}</p>
            {item.tech ? (
              <div className="tech">
                {item.tech.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            ) : null}
            <TimelineActions item={item} />
          </div>
        </li>
      ))}
    </ol>
  )
}
