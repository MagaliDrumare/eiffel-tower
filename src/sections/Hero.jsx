export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__left">
        <span className="hero__eyebrow">Paris, France · Since 1889</span>

        <h1 className="hero__headline">
          An icon<br />
          <em>above all.</em>
        </h1>

        <p className="hero__subtext">
          330 metres of wrought iron. Built in 26 months.
          Visited by 7 million people every year. There is nothing else like it.
        </p>

        <div className="hero__actions">
          <a href="#order" className="btn-primary">
            Book Tickets — €29
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#scroll-section" className="btn-ghost">Discover the tower</a>
        </div>
      </div>

      <div className="hero__right">
        <div className="hero__video-wrap">
          <video
            className="hero__video"
            src="/eiffel.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </section>
  )
}
