import styles from './Hero.module.css'

const SKILLS = [
  'Rust', 'Solidity', 'ZK Proofs', 'EVM Internals',
  'OP Stack', 'MoveVM', 'devp2p', 'L2 Sequencers',
  'Async Rust', 'gRPC', 'Kademlia DHT', 'Cairo/STARK',
]

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.grid}>

        {/* Left — text */}
        <div className={styles.left}>
          <p className={styles.greeting}>
            <span className={styles.red}>//</span> Blockchain Engineer
          </p>

          <h1 className={styles.name}>
            Prateush Sharma<span className={styles.dot}>.</span>
          </h1>

          <p className={styles.tagline}>
  Building low-level blockchain infra —<br />
  Ethereum P2P stacks, blobs and data availability,<br />
  DeFi systems, cross-VM execution & L2 tooling.
</p>

          <div className={styles.skills}>
            {SKILLS.map(s => (
              <span key={s} className={styles.skill}>{s}</span>
            ))}
          </div>

          <div className={styles.cta}>
            <a href="#projects" className={styles.btnPrimary}>
              View Projects
            </a>
            <a href="/resume.pdf" download="Prateush_Sharma_resume.pdf" className={styles.btnGhost}>
              Download Resume
            </a>
            <a href="#contact" className={styles.btnGhost}>
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right — photo + stats */}
        <div className={styles.right}>
          <div className={styles.photoWrap}>
            {/* Replace src with your actual photo */}
            <img src="/photo.jpeg" alt="Prateush Sharma" className={styles.photo} />
            <div className={styles.photoCornerTL} />
            <div className={styles.photoCornerBR} />
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>2+</span>
              <span className={styles.statLabel}>OSS Projects</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>L2</span>
              <span className={styles.statLabel}>Specialization</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>ZK</span>
              <span className={styles.statLabel}>Cryptography</span>
            </div>
          </div>
        </div>

      </div>

      {/* Scan line decoration */}
      <div className={styles.scanLine} />
    </section>
  )
}
