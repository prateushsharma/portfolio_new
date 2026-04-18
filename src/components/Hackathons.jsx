import styles from './Hackathons.module.css'

const HACKATHONS = [
  // Fill in your hackathon wins / participations
  {
    name: 'ETHGlobal — Example',
    result: '🏆 Winner',
    project: 'Your project name here',
    desc: 'Brief description of what you built and why it won.',
    tags: ['Solidity', 'ZK', 'L2'],
    year: '2025',
    link: '#',
  },
  {
    name: 'Example Hackathon',
    result: 'Finalist',
    project: 'Another project',
    desc: 'Brief description of what you built.',
    tags: ['Rust', 'EVM'],
    year: '2024',
    link: '#',
  },
]

export default function Hackathons() {
  return (
    <section id="hackathons">
      <div className="section-wrapper">
        <p className="section-label">Hackathons</p>

        <div className={styles.list}>
          {HACKATHONS.map((h, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.left}>
                <span className={styles.year}>{h.year}</span>
                <span className={styles.result}>{h.result}</span>
              </div>

              <div className={styles.center}>
                <div className={styles.dot} />
                <div className={styles.line} />
              </div>

              <div className={styles.right}>
                <div className={styles.topRow}>
                  <h3 className={styles.name}>{h.name}</h3>
                  <a href={h.link} target="_blank" rel="noreferrer" className={styles.link}>
                    View ↗
                  </a>
                </div>
                <p className={styles.project}>
                  <span className={styles.red}>// </span>{h.project}
                </p>
                <p className={styles.desc}>{h.desc}</p>
                <div className={styles.tags}>
                  {h.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
