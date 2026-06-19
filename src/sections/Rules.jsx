import styles from './Rules.module.css'
import SiteContainer from '../components/SiteContainer'

const DO_LIST = [
  'Share honestly, even the messy parts',
  'Ask dumb questions — the best ones usually are',
  'Buy someone a round',
  'Exchange numbers, not cards',
  'Stay curious longer than comfortable',
]

const DONT_LIST = [
  "Pitching — nobody came here for a deck",
  "Recruiting — this isn't LinkedIn IRL",
  'Selling — seriously',
  "Pretending you're further along than you are",
  "Monopolizing someone's evening",
]

function RuleList({ items, label, labelClass }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item} className={styles.row}>
          <span className={labelClass}>{label}</span>
          <span className={styles.text}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Rules() {
  return (
    <section id="rules" className={styles.rules}>
      <SiteContainer className={styles.inner}>
      <div className={styles.left}>
        <span className={styles.eyebrow}>The do list</span>
        <h2 className={styles.headline}>
          Come ready <span className={styles.headlineAccent}>to be real.</span>
        </h2>
        <RuleList items={DO_LIST} label="YES" labelClass={styles.labelYes} />
      </div>

      <div className={styles.right}>
        <span className={styles.eyebrow}>Leave this at home</span>
        <h2 className={styles.headline}>
          One room, <span className={styles.headlineAccent}>one vibe.</span>
        </h2>
        <RuleList items={DONT_LIST} label="NO" labelClass={styles.labelNo} />
      </div>
      </SiteContainer>
    </section>
  )
}
