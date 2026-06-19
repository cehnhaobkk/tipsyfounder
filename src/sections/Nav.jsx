import logoSvg from '../assets/logo.svg?raw'
import SiteContainer from '../components/SiteContainer'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <SiteContainer className={styles.inner}>
      <a
        href="#"
        className={styles.logoLink}
        aria-label="Tipsyfounder home"
        dangerouslySetInnerHTML={{ __html: logoSvg }}
      />
      <a href="#signup" className={styles.badge}>
        Become a Member
        <svg
          className={styles.badgeArrow}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      </SiteContainer>
    </nav>
  )
}
