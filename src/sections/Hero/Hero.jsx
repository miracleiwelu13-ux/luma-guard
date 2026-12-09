import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Lumi from '../../components/Lumi/Lumi'
import './Hero.css'

// What Lumi says each time you tap her.
const LUMI_LINES = [
  "Hi, I'm Lumi! Tap me.",
  "I keep the light on while you rest.",
  'Urge at 2 AM? I stay up with you.',
  "Slips happen. We just start again.",
  'Day 1 counts. So does today.',
  "You're stronger than a 10-minute urge.",
  "No judgment here. Ever.",
]

function Hero() {
  const [line, setLine] = useState(0)
  const [hop, setHop] = useState(false)

  const poke = () => {
    setLine((l) => (l + 1) % LUMI_LINES.length)
    setHop(true)
    setTimeout(() => setHop(false), 500)
  }

  return (
    <section className="hero-section">
      {/* Background glow */}
      <div className="hero-glow"></div>

      <div className="hero-container">
        {/* LEFT SIDE: Text */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="hero-badge">
            <i className="bi bi-stars"></i> Free for Android
          </div>

          <h1 className="hero-headline">
            Protect your mind. <br />
            <span className="text-glow">Protect your focus.</span>
          </h1>

          <h2 className="hero-subhead">Don't drop your guard.</h2>

          <p className="hero-small-text">
            LumaGuard blocks adult sites, stays with you through the hard moments, and
            cheers for every day you win. Meet Lumi, your little guard with a big heart.
          </p>

          <div className="hero-actions">
            <Link to="/get-started" className="btn-primary">
              Get Started Free
            </Link>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Lumi */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        >
          <button type="button" className="lumi-stage" onClick={poke} aria-label="Tap Lumi">
            <div className="lumi-bubble" key={line}>{LUMI_LINES[line]}</div>
            <div className={`lumi-wrap ${hop ? 'lumi-hop' : ''}`}>
              <Lumi size={340} mood={hop ? 'cheer' : 'happy'} />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
