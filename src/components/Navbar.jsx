import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__brand">
        Tour<span>Eiffel</span>
      </div>
      <ul className="navbar__links">
        <li><a href="#scroll-section">Discover</a></li>
        <li><a href="#features">Histoire</a></li>
        <li><a href="#specs">Infos</a></li>
        <li><a href="#order" className="navbar__cta">Book Tickets — €29</a></li>
      </ul>
    </nav>
  )
}
