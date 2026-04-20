import { useState } from 'react'
import styles from './Contact.module.css'

const EMAIL = 'prateushsharma@gmail.com'
const LINKEDIN = 'https://linkedin.com/in/prateushsharma'
const X_PROFILE = 'https://x.com/PrateushSharma'

export default function Contact() {
  const [copied, setCopied] = useState(false)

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
              Open to Software Engineering, L2 tooling roles, infra engineering,
              Blockchain Engineering and interesting blockchain research collaborations.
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

            <a href={`mailto:${EMAIL}`} className={styles.actionBtn}>
              <EmailIcon />
              Send Email
              <span className={styles.arrow}>↗</span>
            </a>

            <a href={LINKEDIN} target="_blank" rel="noreferrer" className={styles.actionBtn}>
              <LinkedInIcon />
              Send LinkedIn DM
              <span className={styles.arrow}>↗</span>
            </a>

            <a href={X_PROFILE} target="_blank" rel="noreferrer" className={styles.actionBtn}>
              <XIcon />
              Send X DM
              <span className={styles.arrow}>↗</span>
            </a>

            <p className={styles.note}>Response time: usually within 24–48 hours.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="1" y="3" width="14" height="10" rx="1.5" />
      <path d="M1 4l7 5 7-5" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="1" y="1" width="14" height="14" rx="2" />
      <path d="M4 6.5v5M4 4.5v.01M7 11.5V9c0-1 .5-1.5 1.5-1.5S10 8 10 9v2.5M7 8v3.5" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M2 2.5l4.5 5.5L2 13.5h1.5l3.5-4 3 4H13l-4.7-5.8L13 2.5h-1.5L8.2 6.2 5.5 2.5H2z" />
    </svg>
  )
}