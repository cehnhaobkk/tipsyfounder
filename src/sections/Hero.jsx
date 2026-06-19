import styles from './Hero.module.css'
import SiteContainer from '../components/SiteContainer'

const FEATURES = [
  'Real conversation, zero pitch decks',
  'Bi-weekly Bangkok taproom afternoons',
  'Small rooms, ~20 founders max',
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      <SiteContainer className={styles.content}>
        <h1 className={styles.headline}>
          Where ideas
          <br />
          <span className={styles.headlineAccent}>pour freely.</span>
        </h1>

        <ul className={styles.features}>
          {FEATURES.map((feature) => (
            <li key={feature} className={styles.featureItem}>
              {feature}
            </li>
          ))}
        </ul>

        <div className={styles.ctas}>
          <a href="#signup" className={styles.primaryBtn}>
            Join the founding list
          </a>
          <a href="#about" className={styles.secondaryBtn}>
            Learn more
          </a>
        </div>

        <p className={styles.disclaimer}>
          Join now · Early access before the official launch
        </p>
      </SiteContainer>
    </section>
  )
}
