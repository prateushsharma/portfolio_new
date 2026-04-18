import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const EMAIL = 'your@email.com' // <-- replace with your email

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact">
      <div className="section-wrapper">
        <p className="section-label">Contact</p>

        <div className={styles.wrapper}>
          <div className={styles.left}>
            <h2 className={styles.heading}>
              Let's build something<br />
              <span className={styles.red}>on-chain.</span>
            </h2>
            <p className={styles.sub}>
              Open to L2 tooling roles, infra engineering, ZK projects,
              and interesting blockchain research collaborations.
            </p>
          </div>

          <div className={styles.right}>
            <div className={styles.emailBlock}>
              <span className={styles.emailLabel}>// email</span>
              <span className={styles.emailValue}>{EMAIL}</span>
              <button className={styles.copyBtn} onClick={handleCopy}>
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className={styles.mailBtn}
            >
              Send Email ↗
            </a>

            <p className={styles.note}>
              Response time: usually within 24–48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
