import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../../config'
import Lumi from '../../components/Lumi/Lumi'
import './GetStartedPage.css'

export default function GetStartedPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ email: email.trim() })
      })
      // 409 = this email is already on the list, which is fine for the visitor
      if (res.ok || res.status === 409) setSubmitted(true)
      else setError('Something went wrong. Please try again in a moment.')
    } catch {
      setError('Could not connect. Check your internet and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="get-started-page">
      <div className="get-started-container">
        
        {/* Left Side: Copy & Form */}
        <div className="gs-content">
          <div className="problem-badge">Early Access</div>
          <h1>Take back your focus.</h1>
          <p>
            LumaGuard for Android is in testing and will be on Google Play soon. Drop your email below and we'll tell you the day it is live.
          </p>

          {submitted ? (
            <motion.div 
              className="gs-success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Lumi size={84} mood="cheer" className="gs-success-lumi" />
              <h3>You're on the list!</h3>
              <p>Keep an eye on your inbox. We'll email you when LumaGuard is on Google Play.</p>
            </motion.div>
          ) : (
            <form className="gs-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-primary" disabled={sending}>
                {sending ? 'Joining...' : 'Join the Waitlist'}
              </button>
            </form>
          )}

          {error && <p className="gs-error">{error}</p>}

          <div className="gs-features-list">
            <div className="gs-feature">
              <i className="bi bi-shield-check"></i>
              <span>Free forever core protection</span>
            </div>
            <div className="gs-feature">
              <i className="bi bi-lock"></i>
              <span>No credit card required</span>
            </div>
            <div className="gs-feature">
              <i className="bi bi-phone"></i>
              <span>Made for Android</span>
            </div>
          </div>
        </div>

        {/* Right Side: Phone mockup of the app (example numbers) */}
        <motion.div
          className="gs-visual"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="ph-top">
                <i className="bi bi-shield-lock-fill"></i> LumaGuard
              </div>

              <div className="ph-lumi">
                <Lumi size={74} mood="cheer" />
                <div className="ph-bubble">A whole week and more! I am so proud.</div>
              </div>

              <div className="ph-streak">
                <div className="ph-ring">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" className="ph-ring-bg" />
                    <circle cx="50" cy="50" r="42" className="ph-ring-fg" />
                  </svg>
                  <div className="ph-ring-text">
                    <strong>9</strong>
                    <span>days safe</span>
                  </div>
                </div>
                <div className="ph-streak-text">
                  <small>YOUR STREAK</small>
                  <p>5 more days to reach 14</p>
                </div>
              </div>

              <div className="ph-urge">
                <i className="bi bi-heart-fill"></i> I feel an urge
              </div>

              <div className="ph-on">
                <i className="bi bi-check-circle-fill"></i> Protection is on
              </div>
              <div className="ph-example">Example screen</div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
