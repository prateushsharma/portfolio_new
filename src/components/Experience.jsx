import { useState } from 'react'
import styles from './Experience.module.css'

const EXPERIENCES = [
  {
    company: 'Umi Network',
    role: 'Blockchain Engineer Intern',
    period: 'Mid–Late 2025',
    type: 'Internship',
    description:
      'Built cross-VM execution logic bridging MoveVM and EVM. Developed the Umi Agent Kit SDK for programmatic chain interaction. Studied OP Stack internals and contributed to OP-Move design exploration.',
    tags: ['MoveVM', 'EVM', 'OP Stack', 'SDK Design', 'Cross-VM Execution', 'Rust'],
  },
  // Add more experiences here
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const exp = EXPERIENCES[active]

  return (
    <section id="experience">
      <div className="section-wrapper">
        <p className="section-label">Experience</p>

        <div className={styles.layout}>
          {/* Sidebar */}
          <div className={styles.sidebar}>
            {EXPERIENCES.map((e, i) => (
              <button
                key={i}
                className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabCompany}>{e.company}</span>
                <span className={styles.tabPeriod}>{e.period}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className={styles.content} key={active}>
            <div className={styles.header}>
              <div>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.company}>
                  <span className={styles.red}>@</span> {exp.company}
                </p>
              </div>
              <span className={styles.badge}>{exp.type}</span>
            </div>

            <p className={styles.period}>{exp.period}</p>

            <p className={styles.desc}>{exp.description}</p>

            <div className={styles.tags}>
              {exp.tags.map(t => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
