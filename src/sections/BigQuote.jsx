import illustration from '../assets/quote-illustration.png'
import styles from './BigQuote.module.css'
import SiteContainer from '../components/SiteContainer'

export default function BigQuote() {
  return (
    <section className={styles.section}>
      <SiteContainer>
        <blockquote className={styles.quote}>
          Most great ideas started somewhere{' '}
          <span className={styles.accent}>tipsy</span>
        </blockquote>
        <p className={styles.attribution}>
          Your next great idea is one drink away.
        </p>
        <figure className={styles.illustrationWrap}>
          <img
            className={styles.illustration}
            src={illustration}
            alt=""
            aria-hidden="true"
          />
        </figure>
      </SiteContainer>
    </section>
  )
}
