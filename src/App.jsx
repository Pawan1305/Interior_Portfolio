import { useState } from 'react'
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
  return (
    <header className="header">
      <a className="brand" href="#top">{site.brand}</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about" className="wide-only">About</a>
        <a href="#services" className="wide-only">Services</a>
        <a href="#contact">Contact</a>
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
        <h1>Homes designed around the people in them.</h1>
        <div className="hero-side">
          <p>
            {site.brand} designs calm, characterful interiors for homes and
            workplaces in {site.location} and beyond.
          </p>
          <WhatsAppLink message={HELLO}>Start a conversation</WhatsAppLink>
        </div>
      </div>
      <Photo
        name="hero"
        alt="Living room with a long grey sofa, timber window frames and garden views"
        sizes="100vw"
        priority
      />
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <Photo
        name="about"
        alt="Entrance hall with a timber ceiling, round mirror and herringbone floor"
        sizes="(max-width: 800px) 100vw, 42vw"
      />
      <div>
        <h2>A good room starts with a long conversation.</h2>
        <p>
          Before any drawings, we ask how you spend a Sunday, where the bags get
          dropped and which chair everyone fights over. The answers shape the plan.
        </p>
        <p>
          From there it is a small, hands-on process: a layout you can walk
          through, materials you can hold, and one person to call until the last
          lamp is in place.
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
      <ul>
        {site.socials.map((s) => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.name} <span>{s.handle}</span>
            </a>
          </li>
        ))}
      </ul>
      <p>
        {site.location}
        <br />
        {site.hours}
      </p>
      <p>© {new Date().getFullYear()} {site.brand}</p>
    </footer>
  )
}
