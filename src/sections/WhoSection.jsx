import styles from './WhoSection.module.css'
import SiteContainer from '../components/SiteContainer'

const CARDS = [
  {
    num: '01',
    title: 'The founder',
    desc: "You're building something and want a room of people who get it — without the pitch pressure.",
  },
  {
    num: '02',
    title: 'The idea person',
    desc: "You have something brewing but haven't started yet. You need conversation, not a course.",
  },
  {
    num: '03',
    title: 'The builder',
    desc: 'Designer, developer, maker — you create things and want to be around people who do too.',
  },
  {
    num: '04',
    title: 'The connector',
    desc: 'You just want to meet interesting people doing interesting things. Drink in hand, no agenda.',
  },
]

export default function WhoSection() {
  return (
    <section id="who" className={styles.section}>
      <SiteContainer>
      <span className={styles.eyebrow}>Who's in the room</span>
      <h2 className={styles.headline}>
        Building something?
        <br />
        Thinking about it?
        <br />
        <span className={styles.headlineAccent}>You're in.</span>
      </h2>

      <div className={styles.grid}>
        {CARDS.map((card) => (
          <article key={card.num} className={styles.card}>
            <span className={styles.num}>{card.num}</span>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.desc}>{card.desc}</p>
          </article>
        ))}
      </div>
      </SiteContainer>
    </section>
  )
}
