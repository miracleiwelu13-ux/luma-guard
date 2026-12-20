import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Lumi from '../../components/Lumi/Lumi'
import './LumiPage.css'

// Lines Lumi says when you tap her.
const LINES = [
  "Hi, I'm Lumi! Tap me.",
  'I keep the light on while you rest.',
  'Urge at 2 AM? I stay up with you.',
  'Slips happen. We just start again.',
  'Day 1 counts. So does today.',
  "You're stronger than a 10-minute urge.",
  'No judgment here. Ever.',
]

const MOMENTS = [
  {
    mood: 'happy',
    title: 'Says hi every day',
    text: 'Open the app and Lumi greets you, based on your streak and the time of day. Tap her for a different message.',
  },
  {
    mood: 'cheer',
    title: 'Cheers your wins',
    text: 'At 1, 3, 7, 14, 30 days and beyond, Lumi throws a little party with confetti.',
  },
  {
    mood: 'worried',
    title: 'Stays with you in a hard moment',
    text: 'When an urge hits, Lumi sits next to the breathing circle and breathes with you until it passes.',
  },
  {
    mood: 'sleepy',
    title: 'Keeps watch at night',
    text: 'With Night shield on, Lumi dozes off while protection stays locked on, so late nights are covered.',
  },
]

export default function LumiPage() {
  const [line, setLine] = useState(0)
  const [hop, setHop] = useState(false)

  const poke = () => {
    setLine((l) => (l + 1) % LINES.length)
    setHop(true)
    setTimeout(() => setHop(false), 500)
  }

  return (
    <div className="lumi-page">
      <div className="lumi-page-container">
        <section className="lp-hero">
          <motion.div
            className="lp-hero-text"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="problem-badge">Meet Lumi</div>
            <h1>Your little guard with a big heart.</h1>
            <p>
              Quitting is serious, but it doesn't have to feel cold. Lumi lives in the LumaGuard app and
              keeps you company through the good days and the hard ones.
            </p>
            <Link to="/get-started" className="btn-primary">
              Get Started Free
            </Link>
          </motion.div>

          <motion.button
            type="button"
            className="lp-stage"
            onClick={poke}
            aria-label="Tap Lumi"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="lp-bubble" key={line}>{LINES[line]}</div>
            <div className={`lp-lumi ${hop ? 'lp-hop' : ''}`}>
              <Lumi size={320} mood={hop ? 'cheer' : 'happy'} />
            </div>
          </motion.button>
        </section>

        <section className="lp-moments">
          <h2>What Lumi does in the app</h2>
          <div className="lp-grid">
            {MOMENTS.map((m) => (
              <div className="lp-card" key={m.title}>
                <Lumi size={110} mood={m.mood} />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-promise">
          <h2>Lumi's promise</h2>
          <ul>
            <li><i className="bi bi-heart-fill"></i> No shame. A slip is a restart, not the end.</li>
            <li><i className="bi bi-lock-fill"></i> Your private stuff stays private. Lumi never sees what you browse.</li>
            <li><i className="bi bi-moon-stars-fill"></i> Here at 2 AM, because that's when it counts.</li>
          </ul>
        </section>

        <section className="lp-cta">
          <Lumi size={120} mood="cheer" />
          <h2>Ready to meet her?</h2>
          <p>LumaGuard is free to start, with no credit card needed.</p>
          <Link to="/get-started" className="btn-primary">Get Started Free</Link>
        </section>
      </div>
    </div>
  )
}
