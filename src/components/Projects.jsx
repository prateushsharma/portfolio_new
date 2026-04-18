import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: '01',
    name: 'EthNetLite',
    desc: 'Ethereum P2P networking stack built from scratch in Rust. Implements Kademlia DHT, ENR records, discv5 peer discovery, RLPx/devp2p handshake, and ETH/66 protocol. Handles fork detection via fork ID.',
    tags: ['Rust', 'devp2p', 'RLPx', 'discv5', 'Kademlia', 'Tokio'],
    github: 'https://github.com/yourusername/EthNetLite',
    highlight: true,
  },
  {
    id: '02',
    name: 'rust-zkp-chaum-pedersen',
    desc: 'Zero-knowledge proof authentication system. Implements the Chaum-Pedersen sigma protocol over secp256k1 with Fiat-Shamir transform for non-interactive proofs. Exposes a gRPC/Tonic API.',
    tags: ['Rust', 'ZK Proofs', 'Chaum-Pedersen', 'secp256k1', 'gRPC', 'Tonic'],
    github: 'https://github.com/yourusername/rust-zkp-chaum-pedersen',
    highlight: false,
  },
  // Add more projects here
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-wrapper">
        <p className="section-label">Projects</p>

        <div className={styles.grid}>
          {PROJECTS.map(p => (
            <div key={p.id} className={`${styles.card} ${p.highlight ? styles.cardHighlight : ''}`}>
              <div className={styles.cardHeader}>
                <span className={styles.cardId}>{p.id}</span>
                <a href={p.github} target="_blank" rel="noreferrer" className={styles.cardLink}>
                  GitHub ↗
                </a>
              </div>

              <h3 className={styles.cardName}>{p.name}</h3>
              <p className={styles.cardDesc}>{p.desc}</p>

              <div className={styles.cardTags}>
                {p.tags.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
