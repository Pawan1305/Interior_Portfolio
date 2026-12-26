import { useEffect, useRef, useState } from 'react'
import { projects, services, site, spaces, stages, whatsappLink } from './site.js'
import Work from './Work.jsx'
import ProjectDialog from './ProjectDialog.jsx'
import { Photo, WhatsAppIcon, WhatsAppLink } from './ui.jsx'

const HELLO = `Hi ${site.brand}, I'd like to talk about an interior project.`

export default function App() {
  const [openProject, setOpenProject] = useState(null)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work projects={projects} onOpen={setOpenProject} />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      {openProject && (
        <ProjectDialog project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current?.focus()
    }
    const onPointerDown = (e) => {
      if (!header.current?.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header className="header" ref={header}>
      <a className="brand" href="#top" onClick={closeMenu}>{site.brand}</a>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label="Menu"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d={menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
      <nav id="main-nav" aria-label="Main" className={menuOpen ? 'open' : undefined}>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a
        className="header-chat"
        href={whatsappLink(HELLO)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>Complete interiors for every room in your home.</h1>
        <div className="hero-side">
          <p>
            {site.brand} is based in {site.location}, and works on homes
            across the whole of the UK.
          </p>
          <WhatsAppLink message={HELLO}>Start a conversation</WhatsAppLink>
        </div>
      </div>
      <Photo
        name="marble-1"
        alt="Media wall with blue backlighting, a flame-effect fire and lit shelving either side"
        sizes="(max-width: 800px) 100vw, 60vw"
        priority
      />
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <Photo
        name="marble-3"
        alt="Alcove fitted with marble-effect shelves, drawers and vertical light strips"
        sizes="(max-width: 800px) 100vw, 42vw"
      />
      <div>
        <h2>Built to fit the room you have.</h2>
        <p>
          Alcoves, sloping stairs, chimney breasts and narrow hallways are where
          fitted furniture earns its place. We plan each piece around the space
          and what you need to keep in it.
        </p>
        <p>
          We are based in {site.location}, and we travel to projects
          anywhere in the UK.
        </p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="services">
      <h2>What we take on</h2>
      <dl>
        {services.map((s) => (
          <div key={s.title}>
            <dt>{s.title}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o}>
            <input
              type="radio"
              name={name}
              checked={value === o}
              onChange={() => onChange(o)}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Contact() {
  const [space, setSpace] = useState(spaces[0])
  const [stage, setStage] = useState(stages[0])
  const message = `Hi ${site.brand}, I'd like to talk about an interior project.\nSpace: ${space}\nStage: ${stage}`

  return (
    <section className="contact" id="contact">
      <div>
        <h2>Tell us about your space</h2>
        <p>
          Pick what fits and we'll put it in a WhatsApp message for you. You can
          edit it before sending.
        </p>
      </div>
      <div className="builder">
        <Choice legend="What are you planning?" name="space" options={spaces} value={space} onChange={setSpace} />
        <Choice legend="Where are you with it?" name="stage" options={stages} value={stage} onChange={setStage} />
        <WhatsAppLink message={message} className="on-dark">Continue on WhatsApp</WhatsAppLink>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand">{site.brand}</p>
      {(site.phone || site.email || site.socials.length > 0) && (
        <ul>
          {site.phone && (
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>
                Call <span>{site.phone}</span>
              </a>
            </li>
          )}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`}>
                Email <span>{site.email}</span>
              </a>
            </li>
          )}
          {site.socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.name} <span>{s.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p>
        {site.location}
        <br />
        {site.area}
        {site.hours && <><br />{site.hours}</>}
      </p>
      <p>© {new Date().getFullYear()} {site.brand}</p>
    </footer>
  )
}
