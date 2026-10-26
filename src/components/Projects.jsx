import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: '01',

    name: 'ExternEVM',

    desc: 'Modular EVM execution architecture built around Reth. Started by extending Reth with a custom 0xAA precompile for protocol-native execution, then evolved into a custom consensus layer communicating with Reth through the Ethereum Engine API. Implements block production, execution payload handling, transaction processing, sequencer-driven execution, and Ethereum settlement flows.',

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
      'L2'
    ],

    github: 'https://github.com/ExternEVM',

    highlight: true,
  },

  {
    id: '02',

    name: 'EthNetLite',

    desc: 'Ethereum P2P networking stack built from scratch in Rust. Implements Kademlia DHT, ENR, discv5 peer discovery, RLPx/devp2p encrypted transport, and the ETH/66 wire protocol with fork-aware handshaking.',

    tags: [
      'Rust',
      'Kademlia',
      'discv5',
      'RLPx',
      'devp2p',
      'async'
    ],

    github: 'https://github.com/PrateushSharma/EthNetLite',

    highlight: true,
  },

  {
    id: '03',

    name: 'rust-zkp-chaum-pedersen',

    desc: 'Zero-knowledge proof authentication system implementing the Chaum-Pedersen protocol with Fiat-Shamir transform. Full gRPC client/server built with Tonic and Protobuf, using secp256k1 for the group operations.',

    tags: [
      'Rust',
      'ZKP',
      'Chaum-Pedersen',
      'gRPC',
      'Tonic',
      'secp256k1'
    ],

    github: 'https://github.com/PrateushSharma/rust-zkp-chaum-pedersen',

    highlight: true,
  },

  {
    id: '04',

    name: 'reth-exdiff',

    desc: 'Reorg-safe canonical state-diff and receipt-proof pipeline built as a native Reth Execution Extension. Tracks every account change, every storage write, and every receipt across Ethereum history — branch-aware, fork-aware, and cryptographically anchored to the canonical chain.',

    tags: [
      'Rust',
      'Reth',
      'Ethereum',
      'ExEx',
      'staged-sync',
      'reorg-handling',
      'state-diffs',
      'receipt-proofs',
      'async'
    ],

    github: 'https://github.com/prateushsharma/reth-exdiff',

    highlight: false,
  },

  {
    id: '05',

    name: 'AutoPool.BET',

    desc: 'Multi-chain AI-powered prediction market where pool creators compete alongside players, eliminating the house edge. Confidence-weighted rewards and cross-chain strategy execution redefine decentralized competitive betting.',

    tags: [
      'Solidity',
      'Chainlink',
      'CCIP',
      'Cross Chain',
      'AI Agent',
      'DeFi'
    ],

    github: 'https://github.com/prateushsharma/AutoPool.BET',

    highlight: false,
  },

  {
    id: '06',

    name: 'ZaZa',

    desc: 'MCP-powered no-code AI Agent creator for blockchain. Build and deploy on-chain agents without writing a single line of smart contract code.',

    tags: [
      'JavaScript',
      'React',
      'AI Agent',
      'MCP',
      'Smart Contract',
      'DeFi'
    ],

    github: 'https://github.com/prateushsharma/ZaZa',

    highlight: false,
  },

  {
    id: '07',

    name: 'forge-7702',

    desc: 'Developer-focused Foundry library for testing EIP-7702 flows including delegation, revocation, re-delegation, signed authorizations, and session-key execution. Abstracts low-level setup into simple helpers for fast and reliable smart contract testing.',

    tags: [
      'Solidity',
      'Foundry',
      'EIP-7702',
      'Testing',
      'Smart Contracts'
    ],

    github: 'https://github.com/prateushsharma/forge-7702',

    highlight: true,
  },
];
export default function Projects() {
  return (
    <section id="projects">
      <div className="section-wrapper">
        <p className="section-label">Projects</p>

        <div className={styles.grid}>
          {PROJECTS.map(p => (
  <div
    key={p.id}
    data-analytics-project={p.name}
    className={`${styles.card} ${p.highlight ? styles.cardHighlight : ''}`}
  >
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