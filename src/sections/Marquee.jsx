import styles from './Marquee.module.css'

const ITEMS = [
  'Founders welcome',
  'No pitch decks',
  'Craft beer included',
  'Bangkok afternoons',
  '20 people max',
  'Real talk only',
  'Best ideas come from tipsy',
  'Bi-weekly sessions',
]

function MarqueeContent({ idPrefix }) {
  return (
    <>
      {ITEMS.map((item, i) => (
        <span key={`${idPrefix}-${i}`} className={styles.item}>
          {item}
          <span className={styles.sep}> ·</span>
        </span>
      ))}
    </>
  )
}

export default function Marquee() {
  return (
    <div className={styles.strip} aria-hidden="true">
      <div className={styles.track}>
        <div className={styles.content}>
          <MarqueeContent idPrefix="a" />
        </div>
        <div className={styles.content}>
          <MarqueeContent idPrefix="b" />
        </div>
      </div>
    </div>
  )
}
