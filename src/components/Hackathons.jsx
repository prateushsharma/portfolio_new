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
    link: 'https://dorahacks.io/buidl/32116',
  },
  {
    name: 'Umi-try-a-thon',
    result: '🥇 1st Prize',
    project: 'Umi Agent Kit',
    desc: 'The Worlds Most Advanced AI-Driven Blockchain Development Platform Revolutionary Natural Language Blockchain Operations with Server-Based Multisig and advance functionalities to build projects on umi network',
    tags: ['MoveVM', 'EVM', 'Umi', 'SDK'],
    year: '2025',
    link: 'https://dorahacks.io/buidl/27277',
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
    project: 'Stellar Track ',
    desc: 'Won stellar track for building stellar orbit, remix ide for stellar blockchain development',
    tags: ['Stellar'],
    year: '2025',
    link: 'https://dorahacks.io/buidl/24604',
  },
    {
    name: 'Aleph Hackathon ×2',
    result: '🏅 Winner',
    project: 'Citrea Track ',
    desc: 'Won Citrea track for buildsing multi agent system using ERC 8004 standard',
    tags: ['Citrea'],
    year: '2025',
    link: '#',
  },
  {
    name: 'Chainlink Chromium',
    result: '🏅 Winner',
    project: 'Avalanche Track',
    desc: 'AutoPool.BET is a revolutionary multi-chain AI-powered prediction market where pool creators compete alongside players, eliminating the house edge. Confidence-weighted rewards and cross-chain strategy execution redefine decentralized competitive betting on Avalanche.',
    tags: ['Chainlink', 'Avalanche', 'CCIP', 'Solidity'],
    year: '2025',
    link: 'https://github.com/prateushsharma/AutoPool.BET',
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