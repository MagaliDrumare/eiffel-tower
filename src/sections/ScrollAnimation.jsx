import { useRef, useEffect, useState } from 'react'

const TOTAL_FRAMES = 125
const FRAME_DIR = '/frames/'
const FRAME_EXT = '.jpg'

const PHASES = [
  {
    id: 'phase-1',
    label: 'History',
    title: 'Born in 1889',
    desc: 'Designed by Gustave Eiffel for the 1889 World\'s Fair. Built in just 26 months by 300 workers.',
    start: 0.08,
    end: 0.26,
    side: 'left',
  },
  {
    id: 'phase-2',
    label: 'Architecture',
    title: '18,038 Parts',
    desc: 'Over 18,000 individual iron components, held together by 2.5 million rivets. No two parts are the same.',
    start: 0.30,
    end: 0.48,
    side: 'right',
  },
  {
    id: 'phase-3',
    label: 'Illuminations',
    title: '20,000 Bulbs',
    desc: 'Every night, 20,000 light bulbs make the tower sparkle for 5 minutes on the hour. A Parisian ritual.',
    start: 0.52,
    end: 0.70,
    side: 'left',
  },
  {
    id: 'phase-4',
    label: 'The Summit',
    title: '276 m High',
    desc: 'The top-floor observatory offers an unobstructed 360° view stretching up to 70 km on clear days.',
    start: 0.74,
    end: 0.92,
    side: 'right',
  },
]

export default function ScrollAnimation() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const framesRef = useRef([])
  const stateRef = useRef({ currentFrame: 0, drawnFrame: -1, rafId: null })

  const [loadProgress, setLoadProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [activePhase, setActivePhase] = useState(null)

  useEffect(() => {
    const loadFrames = async () => {
      const BATCH = 20
      const images = new Array(TOTAL_FRAMES).fill(null)

      for (let i = 0; i < TOTAL_FRAMES; i += BATCH) {
        const batch = []
        for (let j = i; j < Math.min(i + BATCH, TOTAL_FRAMES); j++) {
          batch.push(
            new Promise((resolve) => {
              const img = new Image()
              const n = String(j + 1).padStart(4, '0')
              img.src = `${FRAME_DIR}frame-${n}${FRAME_EXT}`
              img.onload = () => { images[j] = img; resolve() }
              img.onerror = () => resolve()
            })
          )
        }
        await Promise.all(batch)
        setLoadProgress(Math.min(i + BATCH, TOTAL_FRAMES))
      }

      framesRef.current = images
      setLoaded(true)
    }

    loadFrames()
  }, [])

  useEffect(() => {
    if (!loaded) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const container = containerRef.current

    canvas.width = 1920
    canvas.height = 1920

    if (framesRef.current[0]) {
      ctx.drawImage(framesRef.current[0], 0, 0, 1920, 1920)
      stateRef.current.drawnFrame = 0
    }

    const getProgress = () => {
      const rect = container.getBoundingClientRect()
      const raw = -rect.top / (rect.height - window.innerHeight)
      return Math.max(0, Math.min(1, raw))
    }

    const onScroll = () => {
      const progress = getProgress()
      stateRef.current.currentFrame = Math.min(
        Math.floor(progress * TOTAL_FRAMES),
        TOTAL_FRAMES - 1
      )
      let next = null
      for (const p of PHASES) {
        if (progress >= p.start && progress <= p.end) { next = p.id; break }
      }
      setActivePhase(next)
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    const tick = () => {
      const { currentFrame, drawnFrame } = stateRef.current
      if (currentFrame !== drawnFrame && framesRef.current[currentFrame]) {
        ctx.drawImage(framesRef.current[currentFrame], 0, 0, 1920, 1920)
        stateRef.current.drawnFrame = currentFrame
      }
      stateRef.current.rafId = requestAnimationFrame(tick)
    }
    stateRef.current.rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(stateRef.current.rafId)
    }
  }, [loaded])

  const pct = Math.round((loadProgress / TOTAL_FRAMES) * 100)

  return (
    <section id="scroll-section" className="scroll-section" ref={containerRef}>
      <div className="scroll-section__reviews">
        <div className="review-card">
          <div className="review-card__stars">★★★★★</div>
          <p className="review-card__quote">"Standing at the top as Paris spreads out below you — there are no words. An absolute must."</p>
          <span className="review-card__author">— Sophie M., Paris</span>
        </div>
        <div className="review-card">
          <div className="review-card__stars">★★★★★</div>
          <p className="review-card__quote">"Watching the tower sparkle at night from the Trocadéro is one of the most magical moments of my life."</p>
          <span className="review-card__author">— Luca R., Rome</span>
        </div>
        <div className="review-card">
          <div className="review-card__stars">★★★★★</div>
          <p className="review-card__quote">"The engineering up close is breathtaking. Gustave Eiffel was a genius. Book the top floor."</p>
          <span className="review-card__author">— James O., London</span>
        </div>
      </div>

      <div className="scroll-section__sticky">
        <div className="scroll-phases-panel scroll-phases-panel--left">
          {PHASES.filter((p) => p.side === 'left').map((phase) => (
            <div
              key={phase.id}
              className={[
                'scroll-phase',
                activePhase === phase.id ? 'scroll-phase--visible' : '',
              ].join(' ')}
            >
              <span className="scroll-phase__label">{phase.label}</span>
              <h3 className="scroll-phase__title">{phase.title}</h3>
              <p className="scroll-phase__desc">{phase.desc}</p>
            </div>
          ))}
        </div>

        <div className="scroll-section__canvas-wrap">
          {!loaded && (
            <div className="scroll-section__loader">
              <div className="scroll-section__loader-track">
                <div
                  className="scroll-section__loader-bar"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="scroll-section__loader-text">Loading — {pct}%</span>
            </div>
          )}
          <canvas
            ref={canvasRef}
            className="scroll-section__canvas"
            style={{ opacity: loaded ? 1 : 0 }}
          />
        </div>

        <div className="scroll-phases-panel scroll-phases-panel--right">
          {PHASES.filter((p) => p.side === 'right').map((phase) => (
            <div
              key={phase.id}
              className={[
                'scroll-phase',
                'scroll-phase--right',
                activePhase === phase.id ? 'scroll-phase--visible' : '',
              ].join(' ')}
            >
              <span className="scroll-phase__label">{phase.label}</span>
              <h3 className="scroll-phase__title">{phase.title}</h3>
              <p className="scroll-phase__desc">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
