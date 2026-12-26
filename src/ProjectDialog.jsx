import { useEffect, useRef } from 'react'
import { site } from './site.js'
import { Photo, WhatsAppLink } from './ui.jsx'

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.documentElement.classList.add('locked')
    return () => document.documentElement.classList.remove('locked')
  }, [])

  return (
    <dialog
      ref={ref}
      className={`project ${project.text}`}
      style={{ backgroundColor: project.wall }}
      aria-labelledby="project-title"
      onClose={onClose}
    >
      <div className="project-bar">
        <button type="button" className="text-link" onClick={() => ref.current.close()}>
          Close
        </button>
      </div>
      <div className="project-intro">
        <div>
          <h2 id="project-title">{project.title}</h2>
          <p className="meta">{project.meta}</p>
        </div>
        <div>
          <p>{project.summary}</p>
          <WhatsAppLink message={`Hi ${site.brand}, I saw your "${project.title}" project and would like something similar.`}>
            Ask about this project
          </WhatsAppLink>
        </div>
      </div>
      <div className="project-photos">
        {project.images.map((img) => (
          <Photo key={img.name} {...img} sizes={img.wide ? '100vw' : '(max-width: 800px) 100vw, 50vw'} />
        ))}
      </div>
    </dialog>
  )
}
