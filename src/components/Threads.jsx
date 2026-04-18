import styles from './Threads.module.css'

const THREADS = [
  {
    platform: 'X',
    date: 'Jan 2025',
    summary: 'Deep dive into how OP Stack handles cross-domain messaging — why the L2CrossDomainMessenger matters and where most bridges get it wrong.',
    url: 'https://x.com/yourusername/status/your-post-id', // <-- replace
  },
  {
    platform: 'LinkedIn',
    date: 'Feb 2025',
    summary: 'Built a full Ethereum P2P stack from scratch in Rust. Here\'s everything I learned about discv5, RLPx handshakes, and why Kademlia DHT is still underrated.',
    url: 'https://linkedin.com/posts/your-post-id', // <-- replace
  },
  {
    platform: 'X',
    date: 'Mar 2025',
    summary: 'ZK proof systems explained without the math overload — Chaum-Pedersen, Fiat-Shamir transform, and why sigma protocols are the right mental model.',
    url: 'https://x.com/yourusername/status/your-post-id', // <-- replace
  },
  {
    platform: 'LinkedIn',
    date: 'Apr 2025',
    summary: 'My internship at Umi Network: what cross-VM execution between MoveVM and EVM actually looks like in practice, and why it\'s harder than it sounds.',
    url: 'https://linkedin.com/posts/your-post-id', // <-- replace
  },
  // Add more threads here
]

const PlatformIcon = ({ platform }) => {
  if (platform === 'X') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

export default function Threads() {
  return (
    <section id="threads">
      <div className="section-wrapper">
        <p className="section-label">Threads & Posts</p>

        <div className={styles.grid}>
          {THREADS.map((t, i) => (
            <a
              key={i}
              href={t.url}
              target="_blank"
              rel="noreferrer"
              className={`${styles.card} ${t.platform === 'X' ? styles.cardX : styles.cardLI}`}
            >
              <div className={styles.cardTop}>
                <span className={`${styles.badge} ${t.platform === 'X' ? styles.badgeX : styles.badgeLI}`}>
                  <PlatformIcon platform={t.platform} />
                  {t.platform === 'X' ? 'X / Twitter' : 'LinkedIn'}
                </span>
                <span className={styles.date}>{t.date}</span>
              </div>

              <p className={styles.summary}>{t.summary}</p>

              <div className={styles.cardBottom}>
                <span className={styles.readMore}>Read thread ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}