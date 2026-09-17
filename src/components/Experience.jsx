import { useState } from 'react'
import styles from './Experience.module.css'

const EXPERIENCES = [
  {
    company: 'ExternEVM',

    role: 'Blockchain Protocol Engineer',

    period: '2025–2026',

    type: 'Independent Project',

    description:
      'Designed and built a custom EVM execution architecture around Reth, initially extending the client with a custom 0xAA precompile for protocol-native execution and later evolving the system into a modular stack with a custom consensus layer communicating with Reth as the execution layer through the Ethereum Engine API. Implemented execution payload construction, block production flows, transaction processing, and consensus-to-execution coordination while exploring sequencer-based architectures that settle state and transaction commitments to Ethereum. Worked extensively with Reth internals, EVM execution semantics, JSON-RPC and Engine API interfaces, custom precompiles, and modular blockchain architecture, while designing SDK-level abstractions for interacting with the protocol.',

    tags: [
      'Rust',
      'Reth',
      'EVM',
      'Ethereum',
      'Engine API',
      'Precompiles',
      'Execution Layer',
      'Consensus Layer',
      'Sequencer',
      'L2 Architecture',
      'Protocol Engineering',
    ],
  },

  {
    company: 'Umi Network',

    role: 'Blockchain Engineer',

    period: 'Mid–Late 2025',

    type: 'Internship',

    description:
      'Engineered cross-VM interoperability between MoveVM and EVM by implementing transaction serialization pipelines, ABI encoding/decoding paths, byte-level execution compatibility, and deterministic state propagation across VM boundaries. Built the Umi Agent Kit SDK for programmatic transaction composition, signing, broadcast, and autonomous multi-step on-chain execution. Analyzed OP Stack internals and contributed to OP-Move exploration spanning execution semantics, settlement design, and modular L2 architecture.',

    tags: [
      'MoveVM',
      'EVM',
      'OP Stack',
      'SDK Design',
      'Cross-VM Execution',
      'Rust',
    ],
  },

  {
    company: 'AuctionX',

    role: 'Software Engineer',

    period: 'Mid–Late 2024',

    type: 'Internship',

    description:
      'Built a hybrid onchain-offchain auction protocol with Ethereum settlement, smart-contract-based bid escrow/fund management, and a low-latency real-time bidding backend. Developed a concurrency-safe bidding engine in Node.js and Go over WebSockets with atomic bid processing, deterministic state transitions, authenticated session control, and consistent real-time state propagation. Integrated PostgreSQL (Prisma ORM) for persistent state, optimized schema/indexing/query paths for lower peak-time latency, used IPFS for decentralized metadata and media storage, built a React frontend for wallet-connected auction flows, and containerized services with Docker alongside CI/CD pipelines for reliable automated delivery. Also explored private bidding mechanisms and L2-based scaling strategies for blockchain-native auction execution.',

    tags: [
      'Ethereum',
      'Solidity',
      'Node.js',
      'Go',
      'PostgreSQL',
      'Prisma',
      'WebSockets',
      'React',
      'IPFS',
      'Docker',
      'CI/CD',
      'L2',
      'Web3',
    ],
  },

  // Add more experiences here
];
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
                <span className={styles.tabPreview}>{e.description}</span>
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
