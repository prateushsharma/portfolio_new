import styles from './ResearchPapers.module.css'

const PAPERS = [
  {
    title: 'D-RecSys: A Decentralized Recommendation Framework for Web 3.0-Based Content-Sharing Platforms',
    venue: 'ACM Digital Library',
    year: '2024',
    desc: 'Proposes a decentralized recommendation system architecture for Web3 content platforms, addressing trust, censorship resistance, and incentive alignment in peer-to-peer content discovery.',
    tags: ['Web3', 'Decentralized Systems', 'Recommendation Systems', 'P2P'],
    link: 'https://dl.acm.org/doi/10.1145/3771093',
    type: 'Paper',
  },
  // Add more papers / articles here
]

export default function ResearchPapers() {
  return (
    <section id="research">
      <div className="section-wrapper">
        <p className="section-label">Research & Writing</p>

        <div className={styles.list}>
          {PAPERS.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className={styles.item}
            >
              <div className={styles.meta}>
                <span className={styles.type}>{p.type}</span>
                <span className={styles.year}>{p.year}</span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.venue}>{p.venue}</p>
                <p className={styles.desc}>{p.desc}</p>
                <div className={styles.tags}>
                  {p.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
              </div>

              <span className={styles.arrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}