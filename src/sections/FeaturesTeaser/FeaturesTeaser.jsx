import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './FeaturesTeaser.css'

const topFeatures = [
  // --- FREE ---
  {
    icon: 'bi-shield-lock',
    title: 'Phone-wide Blocking',
    desc: 'Adult sites are blocked across the browsers and apps on your Android phone. The check stays on your phone.',
    color: 'blue',
    paid: false
  },
  {
    icon: 'bi-hourglass-split',
    title: 'The 1-Hour Wait',
    desc: 'Turning protection off takes a typed passage and a full hour. Most urges are gone long before that.',
    color: 'blue',
    paid: false
  },
  {
    icon: 'bi-chat-dots',
    title: 'AI Companion',
    desc: 'When an urge hits, talk it through with a warm, supportive AI. Free to use.',
    color: 'blue',
    paid: false
  },

  // --- PREMIUM ---
  {
    icon: 'bi-envelope-paper',
    title: 'Accountability Partners',
    desc: 'People you trust are emailed if you start turning protection off. They never see what you browse.',
    color: 'green',
    paid: true
  },
  {
    icon: 'bi-moon-stars',
    title: 'Night Shield',
    desc: 'Protection stays on, and locked, through your sleep hours, when urges hit hardest.',
    color: 'green',
    paid: true
  },
  {
    icon: 'bi-people',
    title: 'Squads',
    desc: 'Tackle this with up to 4 friends: invite-only, with a shared streak board and cheers.',
    color: 'green',
    squad: true
  }
]

export default function FeaturesTeaser() {
  return (
    <section className="features-section">
      <div className="features-container">
        
        <div className="features-header">
          <div className="problem-badge">What's inside</div>
          <h2>Built for the hard moments.</h2>
          <p>The core protection is free, and always will be. Upgrade only if you want extra support.</p>
        </div>

        <div className="features-grid">
          {topFeatures.map((feature, index) => (
            <motion.div 
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {feature.squad ? (
                <div className="paid-badge">
                  <i className="bi bi-people"></i> Squad
                </div>
              ) : feature.paid ? (
                <div className="paid-badge">
                  <i className="bi bi-gem"></i> Premium
                </div>
              ) : null}
              
              <div className={`feature-icon-wrapper ${feature.color}`}>
                <i className={`bi ${feature.icon}`}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="features-cta">
          <Link to="/features" className="btn-secondary">See all features</Link>
        </div>

      </div>
    </section>
  )
}
