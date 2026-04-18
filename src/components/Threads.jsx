import styles from './Threads.module.css'

const THREADS = [
  {
    platform: 'GitHub',
    handle: '@yourusername',
    desc: 'OSS projects — EthNetLite, rust-zkp-chaum-pedersen and more',
    url: 'https://github.com/yourusername',
    color: '#ffffff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    platform: 'LinkedIn',
    handle: '@yourusername',
    desc: 'Professional updates, blockchain engineering posts',
    url: 'https://linkedin.com/in/yourusername',
    color: '#0A66C2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    platform: 'X / Twitter',
    handle: '@yourusername',
    desc: 'Thoughts on L2s, ZK, Rust, and blockchain infra',
    url: 'https://x.com/yourusername',
    color: '#ffffff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    platform: 'Threads',
    handle: '@yourusername',
    desc: 'Casual threads on blockchain, crypto infra, and dev life',
    url: 'https://threads.net/@yourusername',
    color: '#ffffff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.852 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 012.322.156v-.52c0-.96-.266-1.754-.79-2.357-.584-.67-1.49-1.01-2.692-1.01h-.057c-.96.006-2.386.277-3.262 1.73l-1.78-1.096C8.764 2.75 10.5 2.117 12.506 2.1c1.79 0 3.261.484 4.37 1.44 1.064.92 1.642 2.216 1.706 3.756.03.052.059.111.088.167.324.623.594 1.44.594 2.553 0 .205-.01.417-.029.636.88.524 1.592 1.2 2.1 2.003.893 1.404 1.086 3.162.572 5.028-.55 1.988-1.786 3.558-3.587 4.553-1.646.91-3.596 1.374-5.82 1.396l-.314-.632z"/>
      </svg>
    ),
  },
  {
    platform: 'Farcaster',
    handle: '@yourusername',
    desc: 'On-chain social — Web3 native conversations',
    url: 'https://warpcast.com/yourusername',
    color: '#8A63D2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.857 0C5.31 0 0 5.31 0 11.857c0 6.548 5.31 11.857 11.857 11.857 6.548 0 11.857-5.31 11.857-11.857C23.714 5.31 18.405 0 11.857 0zm-2.57 6.857h5.143l.857 3.429h-1.714l-.572-1.714H9.143l-.572 1.714H6.857l.857-3.429zm-1.715 4.286h8.572v5.714H6.857v-1.143h6.857V12.57H6.857v-1.428z"/>
      </svg>
    ),
  },
  {
    platform: 'Telegram',
    handle: '@yourusername',
    desc: 'Direct messages and blockchain community channels',
    url: 'https://t.me/yourusername',
    color: '#26A5E4',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
]

export default function Threads() {
  return (
    <section id="threads">
      <div className="section-wrapper">
        <p className="section-label">Threads & Socials</p>

        <div className={styles.grid}>
          {THREADS.map((t, i) => (
            <a
              key={i}
              href={t.url}
              target="_blank"
              rel="noreferrer"
              className={styles.card}
              style={{ '--accent': t.color }}
            >
              <div className={styles.iconWrap} style={{ color: t.color }}>
                {t.icon}
              </div>

              <div className={styles.body}>
                <div className={styles.top}>
                  <span className={styles.platform}>{t.platform}</span>
                  <span className={styles.handle}>{t.handle}</span>
                </div>
                <p className={styles.desc}>{t.desc}</p>
              </div>

              <span className={styles.arrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}