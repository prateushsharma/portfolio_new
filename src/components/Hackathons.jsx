import styles from './Hackathons.module.css'

const HACKATHONS = [
  {
    name: 'Agentic Ethereum',
    result: '🥇 Winner',
    project: 'Nethermind Starknet Track',
    desc: 'Won the Nethermind Starknet track building an agentic Ethereum application leveraging Starknet for execution.',
    tags: ['Starknet', 'Agents', 'Ethereum'],
    year: '2025',
    link: '#',
  },
  {
    name: 'BASE Wallet Risk Scoring',
    result: '🥇 1st Prize',
    project: 'On-chain wallet risk scoring system',
    desc: 'Built a real-time wallet risk scoring engine on BASE using on-chain data and ML-driven heuristics.',
    tags: ['BASE', 'Solidity', 'ML', 'DeFi'],
    year: '2025',
    link: '#',
  },
  {
    name: 'Umi-try-a-thon',
    result: '🥇 1st Prize',
    project: 'Umi Network Hackathon',
    desc: 'First place at Umi Network\'s internal hackathon, building on cross-VM execution and the Umi Agent Kit SDK.',
    tags: ['MoveVM', 'EVM', 'Umi', 'SDK'],
    year: '2025',
    link: '#',
  },
  {
    name: 'ETH India 24',
    result: '🏅 Winner',
    project: 'Multi-Party Computation Track',
    desc: 'Won the MPC track building a privacy-preserving computation system on Ethereum.',
    tags: ['MPC', 'Ethereum', 'Privacy', 'ZK'],
    year: '2024',
    link: '#',
  },
  {
    name: 'Aleph Hackathon ×2',
    result: '🏅 Winner',
    project: 'Stellar Track · Citrea Track',
    desc: 'Placed in both the Stellar and Citrea tracks across two separate Aleph hackathon editions.',
    tags: ['Stellar', 'Citrea', 'Bitcoin L2'],
    year: '2024',
    link: '#',
  },
  {
    name: 'Chainlink Chromium',
    result: '🏅 Winner',
    project: 'Avalanche Track',
    desc: 'Won the Avalanche track building a Chainlink-powered cross-chain application.',
    tags: ['Chainlink', 'Avalanche', 'CCIP', 'Solidity'],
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