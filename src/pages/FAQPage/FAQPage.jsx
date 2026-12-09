import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './FAQPage.css'

const faqs = [
  {
    q: "Can I just turn LumaGuard off when I get an urge?",
    a: "Not in a split second. To turn protection off, or to allow uninstalling, you first type a short passage by hand and then wait one full hour. With Night shield on (Premium), it cannot be turned off at all during your sleep hours. Partners you choose (Premium) are emailed when you start and when it is actually off. To be honest, Android always lets the owner of a phone remove an app in the end, so LumaGuard works by adding time and people, not force."
  },
  {
    q: "Is the free version actually useful, or just a demo?",
    a: "It's the real thing. Free includes the phone-wide blocking, the 1-hour wait, uninstall protection, the AI companion (with a daily message limit), the Days Safe streak, the urge button with breathing, and My reasons. We don't put basic safety behind a paywall."
  },
  {
    q: "What happens if I try to open a blocked site?",
    a: "It simply fails to load. If you keep trying, LumaGuard notices and sends you a gentle notification with a way to ride out the urge, like the breathing screen or a chat with the AI companion."
  },
  {
    q: "Is my data private?",
    a: "We never see which sites you visit or what you search for. The checks happen on your phone. If you create an account, we store your email and your streak dates. Your reasons, your contact and your urge tags stay only on your phone. AI chat messages are processed by our AI provider and we don't store them. Partners and squad members only get what is described in the Privacy Policy. Nothing about your browsing is ever shared."
  },
  {
    q: "Why does LumaGuard use a VPN connection?",
    a: "It is how an app can check which website addresses your phone looks up, so it can block adult ones. It is a local connection that never leaves your phone. It does not send your traffic anywhere and cannot read your messages or passwords."
  },
  {
    q: "Will it stop my banking app from working?",
    a: "Some banking apps refuse to run while any VPN is on. In LumaGuard, open Banking apps and switch on your bank's app. It will skip LumaGuard and work normally. Web browsers can't be added, so websites stay protected."
  },
  {
    q: "How will the Squad plan work?",
    a: "One person pays and creates a squad of up to 4. The leader invites each person by email, and nobody can join without an invite. Everyone sees each other's name and streak and can send a kind preset message. Squads open with the paid plans."
  },
  {
    q: "Is there an iPhone version?",
    a: "Not yet. LumaGuard starts on Android. iPhone is something we want to do later."
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="faq-page">
      <div className="faq-page-container">
        
        <div className="faq-layout">
          
          {/* Left Column */}
          <div className="faq-sidebar">
            <div className="problem-badge">Support</div>
            <h1>Frequently Asked Questions</h1>
            <p>Quick answers about how LumaGuard works, billing, and your privacy.</p>
            
            <div className="faq-contact-box">
              <h4>Still have questions?</h4>
              <p>Can't find what you're looking for? Reach out and our team will get back to you.</p>
              <Link to="/contact" className="btn-secondary">Get in touch</Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openIndex === index ? 'open' : ''}`}
              >
                <button className="faq-question" onClick={() => toggle(index)}>
                  <span>{faq.q}</span>
                  <i className={`bi bi-plus-lg faq-icon`}></i>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="faq-answer">
                        <p>{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  )
}
