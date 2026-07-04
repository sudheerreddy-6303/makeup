import { useState } from 'react'
import logo from '../assets/logo.png'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#courses', label: 'Courses' },
  { href: '#profile', label: 'Profile' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="Artist Makeup's A2Z logo" />
          <span className="brand-text">
            Artist Makeup's A2Z
            <span>Makeup &amp; Hair Studio, Delhi</span>
          </span>
        </a>

        <nav>
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="nav-cta">Book Now</a>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Book Now</a>
        </div>
      )}
    </header>
  )
}
