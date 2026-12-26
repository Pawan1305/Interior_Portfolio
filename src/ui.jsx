import { whatsappLink } from './site.js'

export function Photo({ name, alt, sizes, wide = false, position, priority = false }) {
  const base = `${import.meta.env.BASE_URL}images/${name}`
  return (
    <img
      src={`${base}.jpg`}
      srcSet={`${base}-small.jpg 900w, ${base}.jpg 1800w`}
      sizes={sizes}
      alt={alt}
      className={wide ? 'wide' : undefined}
      style={position && { objectPosition: position }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.4a8.6 8.6 0 1 1 3.2 3.1z" />
      <path d="M9 8.2c-.7.5-.9 1.500-.4 2.700a8.500 8.500 0 0 0 4.500 4.500c1.200.5 2.200.3 2.700-.4l.2-1-2-1.100-.9.900a6 6 0 0 1-2.900-2.900l.9-.9L10 8z" />
    </svg>
  )
}

export function WhatsAppLink({ message, children, className = '' }) {
  return (
    <a className={`button ${className}`} href={whatsappLink(message)} target="_blank" rel="noreferrer">
      <WhatsAppIcon />
      {children}
    </a>
  )
}
