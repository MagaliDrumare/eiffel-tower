export default function Footer() {
  return (
    <footer className="footer-cta">
      <div className="footer-cta__body">
        <span className="footer-cta__eyebrow">Tour Eiffel · Paris</span>
        <h2 className="footer-cta__headline">
          Paris awaits.<br />
          <em>Will you answer?</em>
        </h2>
        <p className="footer-cta__sub">
          The most iconic view in the world.
          Book your tickets and stand above it all.
        </p>
        <a href="#order" className="btn-white">
          Book Tickets — €29
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      <div className="footer-cta__bottom">
        <span className="footer-cta__brand">Tour<span>Eiffel</span></span>
        <ul className="footer-cta__links">
          <li><a href="#features">Histoire</a></li>
          <li><a href="#specs">Infos</a></li>
          <li><a href="#order">Billets</a></li>
        </ul>
        <span className="footer-cta__copy">© 2025 Tour Eiffel. Tous droits réservés.</span>
      </div>
    </footer>
  )
}
