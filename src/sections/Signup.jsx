import { useState } from 'react'
import { submitSignup } from '../lib/submitSignup'
import SiteContainer from '../components/SiteContainer'
import styles from './Signup.module.css'

const PERK_ICONS = {
  ticket: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 4H5c-1.1 0-2 .9-2 2v2c1.1 0 2 .9 2 2s-.9 2-2 2v2c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2c-1.1 0-2-.9-2-2s.9-2 2-2V6c0-1.1-.9-2-2-2z" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  ),
}

const PERKS = [
  {
    icon: 'ticket',
    title: 'First access to every session',
    desc: 'RSVP opens to founding members 48hrs before public',
  },
  {
    icon: 'chat',
    title: 'Vote on the first topic',
    desc: 'Founding members help shape what we talk about first',
  },
  {
    icon: 'lock',
    title: 'Founding member price lock',
    desc: 'Ticket pricing stays lower for founding list members',
  },
  {
    icon: 'users',
    title: 'Community WhatsApp',
    desc: 'Join the private group before the first event',
  },
]

export default function Signup({ onSuccess }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [building, setBuilding] = useState('')
  const [referral, setReferral] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    setLoading(true)
    setError(null)

    try {
      await submitSignup({
        name: name.trim(),
        email: email.trim(),
        building: building.trim(),
        referral,
      })
      setSubmitted(true)
      onSuccess?.()
    } catch (err) {
      console.error('Signup error:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="signup" className={styles.section}>
      <SiteContainer className={styles.inner}>
        <div className={styles.intro}>
          <span className={styles.badge}>Join as a founding member</span>
          <h2 className={styles.headline}>
            Be first
            <br />
            in the <span className={styles.headlineAccent}>room.</span>
          </h2>
          <p className={styles.sub}>
            We're building the list before we open the doors. Join as a founding
            member and you'll be first to know when we launch, what the first
            topic is, and when RSVP opens.
          </p>

          <ul className={styles.perks}>
            {PERKS.map((p) => (
              <li key={p.title} className={styles.perkCard}>
                <span className={styles.perkIcon}>{PERK_ICONS[p.icon]}</span>
                <p className={styles.perkTitle}>{p.title}</p>
                <p className={styles.perkDesc}>{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {!submitted ? (
          <div className={styles.formArea}>
            <h3 className={styles.formTitle}>Join free, No spam,</h3>
            <p className={styles.formSubtitle}>
              We give you a heads up when doors open
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="fname">First name</label>
                  <input
                    id="fname"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="femail">Email</label>
                  <input
                    id="femail"
                    type="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="fbuilding">
                  What are you building?{' '}
                  <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  id="fbuilding"
                  type="text"
                  placeholder="e.g. a SaaS, a side project, still figuring it out"
                  value={building}
                  onChange={(e) => setBuilding(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="fhear">
                  How did you hear about us?{' '}
                  <span className={styles.optional}>(optional)</span>
                </label>
                <select
                  id="fhear"
                  value={referral}
                  onChange={(e) => setReferral(e.target.value)}
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Friend or colleague</option>
                  <option>Instagram</option>
                  <option>LinkedIn</option>
                  <option>Google</option>
                  <option>Other</option>
                </select>
              </div>

              {error && <p className={styles.error}>{error}</p>}

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? 'Joining...' : 'Join the founding list'}
              </button>
              <p className={styles.fine}>
                Free to join. No card needed. Unsubscribe anytime.
              </p>
            </form>
          </div>
        ) : (
          <div className={styles.success}>
            <div className={styles.successIcon}>🍺</div>
            <h3 className={styles.successH}>You're on the list.</h3>
            <p className={styles.successP}>
              We'll reach out when the first session is ready. Keep an eye on
              your inbox — and follow{' '}
              <strong>@tipsyfounder</strong> on Instagram for updates.
            </p>
          </div>
        )}
      </SiteContainer>
    </section>
  )
}
