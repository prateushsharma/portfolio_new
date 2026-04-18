import styles from './ResearchPapers.module.css'

const PAPERS = [
  // Add your research papers / articles / blog posts here
  {
    title: 'Example: Cross-VM Execution Patterns in MoveVM ↔ EVM Bridges',
    venue: 'Personal Research / Blog',
    year: '2025',
    desc: 'Analysis of cross-VM execution semantics when bridging MoveVM and EVM. Covers type system mismatches, gas accounting, and safety guarantees.',
    tags: ['MoveVM', 'EVM', 'L2', 'VM Design'],
    link: '#',
    type: 'Article',
  },
  {
    title: 'Example: ZK Authentication with Chaum-Pedersen over secp256k1',
    venue: 'Personal Research',
    year: '2024',
    desc: 'Deep dive into implementing the Chaum-Pedersen protocol for zero-knowledge authentication with Fiat-Shamir non-interactive transform.',
    tags: ['ZK Proofs', 'Cryptography', 'Rust'],
    link: '#',
    type: 'Paper',
  },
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
