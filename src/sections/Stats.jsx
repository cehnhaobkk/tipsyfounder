import styles from './Stats.module.css'
import SiteContainer from '../components/SiteContainer'

const STATS = [
  {
    number: '2×',
    caption: 'Every two weeks weekday afternoons',
  },
  {
    number: '~20',
    caption: 'Seats per session capped, always',
  },
  {
    number: '2hrs',
    caption: 'Per session afternoon wind-down',
  },
  {
    number: '1',
    caption: 'Topic per session loose enough to spark',
  },
]

export default function Stats() {
  return (
    <section className={styles.stats}>
      <SiteContainer className={styles.grid}>
        {STATS.map((stat) => (
          <div key={stat.caption} className={styles.cell}>
            <p className={styles.number}>{stat.number}</p>
            <p className={styles.caption}>{stat.caption}</p>
          </div>
        ))}
      </SiteContainer>
    </section>
  )
}
