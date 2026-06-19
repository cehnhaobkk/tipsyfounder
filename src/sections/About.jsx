import styles from './About.module.css'
import SiteContainer from '../components/SiteContainer'

const STEPS = [
  {
    num: '01',
    title: 'RSVP + pay',
    desc: 'Grab a ticket. Entry includes drinks for the full session.',
  },
  {
    num: '02',
    title: 'Show up',
    desc: 'Afternoon, Bangkok craft taproom. Come as you are.',
  },
  {
    num: '03',
    title: 'Get a drink',
    desc: 'Craft beer or soft drink. Settle in. Let the room do the rest.',
  },
  {
    num: '04',
    title: 'Talk, share, connect',
    desc: 'Leave with at least one person worth following up with.',
  },
]

export default function About() {
  return (
    <section className={styles.about}>
      <SiteContainer className={styles.inner}>
      <div className={styles.left}>
        <span className={styles.eyebrow}>What this is</span>
        <h2 className={styles.headline}>
          Most founder events feel like work.{' '}
          <span className={styles.headlineAccent}>This one doesn't.</span>
        </h2>
        <p className={styles.body}>
          Tipsyfounder brings founders, builders, and idea people together at a
          Bangkok craft taproom — bi-weekly, weekday afternoons, always small.
          No panels. No pitching. No lanyards.
        </p>
        <p className={styles.body}>
          Just a room of people who get it, a loose topic to kick things off,
          and enough craft beer to keep the conversation honest.
        </p>
        <blockquote className={styles.quote}>
          After all, most great ideas started somewhere tipsy.
        </blockquote>
        <p className={styles.body}>
          Each session has a loose topic — something worth talking about, not a
          lecture. The rest is up to the room. You might leave with a co-founder,
          a customer, or just someone who finally understands what you're
          building.
        </p>
      </div>

      <div id="about" className={styles.right}>
        <span className={styles.eyebrow}>How it works</span>
        <h2 className={styles.headline}>
          Simple by <span className={styles.headlineAccent}>design.</span>
        </h2>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.num} className={styles.step}>
              <span className={styles.stepNum}>{step.num}</span>
              <div>
                <p className={styles.stepTitle}>{step.title}</p>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      </SiteContainer>
    </section>
  )
}
