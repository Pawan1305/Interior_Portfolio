import { useEffect, useRef, useState } from 'react'
import { Photo } from './ui.jsx'

// The section takes on the wall colour of whichever project is mid-screen.
export default function Work({ projects, onOpen }) {
  const [active, setActive] = useState(0)
  const items = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(Number(hit.target.dataset.index))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [projects])

  const current = projects[active]

  return (
    <section
      className={`work ${current.text}`}
      id="work"
      style={{ backgroundColor: current.wall }}
    >
      <div className="work-index">
        <h2>Selected work</h2>
        <ol>
          {projects.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`} aria-current={i === active ? 'true' : undefined}>
                {p.title}
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="work-list">
        {projects.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            data-index={i}
            ref={(el) => { items.current[i] = el }}
          >
            <button type="button" className="work-photo" onClick={() => onOpen(p)} aria-label={`View ${p.title}`}>
              <Photo {...p.images[0]} sizes="(max-width: 800px) 100vw, 66vw" />
            </button>
            <div className="work-caption">
              <div>
                <h3>{p.title}</h3>
                <p className="meta">{p.meta}</p>
              </div>
              <div>
                <p>{p.summary}</p>
                <button type="button" className="text-link" onClick={() => onOpen(p)}>
                  View project
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
