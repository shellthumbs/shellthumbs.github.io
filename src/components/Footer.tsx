import { useRouter } from '@/context/RouterContext'
import { PRIMARY_FORMAT_COUNT } from '@/data/formats'
import { ShieldCheck, ArrowUpRight } from 'lucide-react'
import styles from './Footer.module.css'

export function Footer() {
  const { navigate } = useRouter()

  const handleNav = (href: string) => {
    navigate(href)
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <a
            href="/"
            className={styles.brand}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/')
            }}
          >
            <img src="/logo.svg" alt="" width={28} height={28} className={styles.logo} />
            <span>ShellThumbs</span>
          </a>
          <p className={styles.tagline}>
            Open-source native Windows Shell Extension providing sub-millisecond thumbnail generation and interactive preview pane rendering for {PRIMARY_FORMAT_COUNT}+ CAD, 3D, vector, RAW, and code formats.
          </p>
          <div className={styles.privacyBadge}>
            <ShieldCheck size={14} style={{ color: 'var(--tone-teal)' }} />
            <span>Zero telemetry. 100% offline &amp; private on your PC.</span>
          </div>
        </div>

        {/* Product column */}
        <div className={styles.col}>
          <span className={styles.colTitle}>Product</span>
          <a
            href="/formats"
            className={styles.link}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/formats')
            }}
          >
            Supported Formats ({PRIMARY_FORMAT_COUNT})
          </a>
          <a
            href="/downloads"
            className={styles.link}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/downloads')
            }}
          >
            Downloads
          </a>
          <a
            href="https://github.com/jishnu-kv/ShellThumbs/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span>GitHub Releases</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
        </div>

        {/* Developers & Community */}
        <div className={styles.col}>
          <span className={styles.colTitle}>Developers</span>
          <a
            href="https://github.com/jishnu-kv/ShellThumbs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span>GitHub Repository</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
          <a
            href="https://github.com/jishnu-kv/ShellThumbs/issues"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span>Report an Issue</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
          <a
            href="/downloads"
            className={styles.link}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/downloads')
            }}
          >
            WinGet Package
          </a>
          <a
            href="https://github.com/jishnu-kv/ShellThumbs/releases"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span>Release Changelog</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
        </div>

        {/* Legal */}
        <div className={styles.col}>
          <span className={styles.colTitle}>Legal &amp; Trust</span>
          <a
            href="/privacy"
            className={styles.link}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/privacy')
            }}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className={styles.link}
            onClick={(e) => {
              e.preventDefault()
              handleNav('/terms')
            }}
          >
            Terms of Service
          </a>
          <a
            href="https://github.com/jishnu-kv/ShellThumbs/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span>Software License</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span>&copy; {new Date().getFullYear()} ShellThumbs. All rights reserved.</span>
        <span>Runs locally on Windows 11 and Windows 10.</span>
      </div>
    </footer>
  )
}

