const FEATURES = [
  {
    number: '01',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4" />
        <path d="M4 12h16" />
      </svg>
    ),
    title: '330 Metres Tall',
    desc: 'From base to antenna tip, the Eiffel Tower stands 330 metres — taller than a 81-storey building. The tallest structure in the world for 41 years.',
  },
  {
    number: '02',
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
      </svg>
    ),
    title: 'Nightly Light Show',
    desc: '20,000 light bulbs illuminate the tower for 5 minutes every hour after dark. First lit in 1985, it has become one of the world\'s most recognisable spectacles.',
  },
  {
    number: '03',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M1 6l5 6 5-4 5 5 5-7" />
        <path d="M21 20H3" />
      </svg>
    ),
    title: '7 Million Visitors',
    desc: 'The most visited paid monument on Earth. Since its opening in 1889, over 300 million people have climbed or ascended the tower.',
  },
]

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="features__header">
        <span className="section-eyebrow">Why the Eiffel Tower</span>
        <h2 className="section-title">One monument.<br />Endless wonder.</h2>
      </div>

      <div className="features__grid">
        {FEATURES.map((f) => (
          <div key={f.number} className="feature-card">
            <span className="feature-card__number">{f.number}</span>
            <div className="feature-card__icon">{f.icon}</div>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
