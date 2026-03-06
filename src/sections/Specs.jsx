const SPECS = [
  { key: 'Height',        val: '330 m (antenna included) · 300 m (original)' },
  { key: 'Weight',        val: '10,100 tonnes total · 7,300 tonnes iron' },
  { key: 'Construction',  val: '1887–1889 · 26 months · 300 workers' },
  { key: 'Components',    val: '18,038 iron parts · 2.5 million rivets' },
  { key: 'Floors',        val: '3 public floors — 57 m · 115 m · 276 m' },
  { key: 'Visitors',      val: '~7 million per year · 300 million since 1889' },
  { key: 'Lights',        val: '20,000 bulbs — sparkle every hour after dark' },
  { key: 'Architect',     val: 'Gustave Eiffel · Stephen Sauvestre (design)' },
  { key: 'Location',      val: 'Champ de Mars, 7th arr., Paris, France' },
]

const INCLUDES = [
  'Access to 1st & 2nd floors',
  'Lift or staircase access',
  'Audio guide (12 languages)',
  'Panoramic observation deck',
  'Gustave Eiffel\'s office visit',
]

export default function Specs() {
  return (
    <section id="specs" className="specs">
      <div className="specs__inner">
        <div>
          <div className="specs__header">
            <span className="section-eyebrow">Facts & Figures</span>
            <h2 className="section-title">A masterpiece<br />of iron.</h2>
          </div>

          <div className="specs__table">
            {SPECS.map((s) => (
              <div key={s.key} className="spec-row">
                <span className="spec-row__key">{s.key}</span>
                <span className="spec-row__val">{s.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="specs__price-card" id="order">
          <span className="price-card__tier">Adult Ticket</span>

          <div className="price-card__amount">
            <span className="price-card__currency">€</span>
            <span className="price-card__number">29</span>
          </div>

          <p className="price-card__desc">
            Skip the queue with online booking.
            Includes lift access to the summit. Free cancellation 24h before.
          </p>

          <div className="price-card__includes">
            {INCLUDES.map((item) => (
              <span key={item} className="price-card__include-item">{item}</span>
            ))}
          </div>

          <div className="price-card__cta">
            <button className="price-card__btn">
              Book Your Visit
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <span className="price-card__note">Free cancellation · Instant confirmation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
