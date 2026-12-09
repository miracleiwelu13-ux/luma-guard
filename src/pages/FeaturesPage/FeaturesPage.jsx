import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './FeaturesPage.css'

const features = [
  // --- FREE ---
  {
    icon: 'bi-shield-lock',
    title: 'Phone-wide Blocking',
    desc: 'Adult sites are blocked across the browsers and apps on your Android phone. The check happens on your phone, and we never see what you visit.',
    tier: 'free'
  },
  {
    icon: 'bi-hourglass-split',
    title: 'The 1-Hour Wait',
    desc: 'To turn protection off, you first finish a short typed passage and then wait one full hour. Most urges are gone long before it ends.',
    tier: 'free'
  },
  {
    icon: 'bi-lock',
    title: 'Block Uninstall',
    desc: 'Turn on uninstall protection and LumaGuard cannot be removed on impulse. Letting it go takes the same passage and the same hour.',
    tier: 'free'
  },
  {
    icon: 'bi-bank',
    title: 'Banking Apps Work',
    desc: 'Some banking apps refuse to run while any VPN is on. Pick them once and they skip LumaGuard, so you can still pay and transfer.',
    tier: 'free'
  },
  {
    icon: 'bi-chat-dots',
    title: 'AI Companion',
    desc: 'When an urge hits, talk it through with a warm, supportive AI. Free, with a daily message limit. Tap a feeling like Bored or Lonely and it answers that.',
    tier: 'free'
  },
  {
    icon: 'bi-calendar-check',
    title: 'Days Safe Streak',
    desc: 'A streak that reflects real progress. Your best streak is always saved.',
    tier: 'free'
  },
  {
    icon: 'bi-wind',
    title: 'Urge Button',
    desc: 'One big button for the hard moments: guided breathing, a soft sound if you want it, and your own reasons shown back to you.',
    tier: 'free'
  },
  {
    icon: 'bi-heart',
    title: 'My Reasons',
    desc: 'Write why you are quitting and who to call. It is kept only on your phone, and shown to you when you need it most.',
    tier: 'free'
  },

  // --- PREMIUM ---
  {
    icon: 'bi-envelope-paper',
    title: 'Accountability Partners',
    desc: 'Choose up to 3 people you trust. They get an email when you start turning protection off, and when it is actually off. They never see what you browse.',
    tier: 'premium'
  },
  {
    icon: 'bi-music-note-beamed',
    title: 'Guided Pauses',
    desc: 'Step-by-step sessions with calming sounds: breathing, grounding, riding the urge and a cold-water reset.',
    tier: 'premium'
  },
  {
    icon: 'bi-graph-up',
    title: 'Trigger Insights',
    desc: 'See what sets off your urges and when they hit hardest, built from the tags you pick. It stays on your phone.',
    tier: 'premium'
  },
  {
    icon: 'bi-moon-stars',
    title: 'Night Shield',
    desc: 'Pick your sleep hours. While it is on, protection stays on and cannot be turned off, even by you.',
    tier: 'premium'
  },
  {
    icon: 'bi-signpost-split',
    title: '30-Day Reset',
    desc: 'One short step a day for 30 days: a lesson, a task and a question. Then a weekly check-in to keep you steady.',
    tier: 'premium'
  },
  {
    icon: 'bi-controller',
    title: 'Distract Me Games',
    desc: 'Fifteen short games, from bubbles and sudoku to solitaire, to give your mind somewhere else to go until the urge passes.',
    tier: 'premium'
  },

  // --- SQUAD ---
  {
    icon: 'bi-people',
    title: 'Squads',
    desc: 'Up to 4 people on one plan. The leader invites each person by email, so nobody joins by accident. Everyone sees names and streaks, nothing else.',
    tier: 'group'
  },
  {
    icon: 'bi-chat-heart',
    title: 'Cheers',
    desc: 'Send a kind word to someone in your squad with one tap, like "Stay strong tonight". Preset messages only, so nothing unkind can be sent.',
    tier: 'group'
  },

  // --- ON THE ROADMAP ---
  {
    icon: 'bi-calendar-heart',
    title: 'Grace Days',
    desc: "1 or 2 free misses a month, so one rough night doesn't wipe out your streak.",
    tier: 'free',
    soon: true
  },
  {
    icon: 'bi-apple',
    title: 'iPhone',
    desc: 'LumaGuard starts on Android. iPhone is something we want to do later.',
    tier: 'free',
    soon: true
  }
]

export default function FeaturesPage() {
  return (
    <div className="features-page">
      <div className="features-page-container">
        
        <div className="features-page-header">
          <div className="problem-badge">The Arsenal</div>
          <h1>Everything you need to hold the line.</h1>
          <p>No dark patterns. No hidden paywalls for basic safety. Here is exactly what you get.</p>
        </div>

        <div className="features-page-grid">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              className="fp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              {/* Badge Logic */}
              {feature.soon ? (
                <div className="tier-badge soon"><i className="bi bi-clock"></i> Coming soon</div>
              ) : feature.tier === 'premium' ? (
                <div className="tier-badge premium"><i className="bi bi-gem"></i> Premium</div>
              ) : feature.tier === 'group' ? (
                <div className="tier-badge premium"><i className="bi bi-people"></i> Squad</div>
              ) : null}

              <div className={`fp-icon ${feature.tier}`}>
                <i className={`bi ${feature.icon}`}></i>
              </div>
              
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="features-page-cta">
          <h2>Ready to secure your focus?</h2>
          <div className="cta-buttons">
            <Link to="/get-started" className="btn-primary">Get LumaGuard Free</Link>
            <Link to="/pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

      </div>
    </div>
  )
}
