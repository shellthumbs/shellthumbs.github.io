import { ShieldCheck } from 'lucide-react'
import styles from './LegalPage.module.css'

export function PrivacyPage() {
  return (
    <div className={`page-container ${styles.page}`}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated: December 1, 2026</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Introduction &amp; Overview</h2>
          <p className={styles.bodyText}>
            ShellThumbs respects your privacy and is engineered to run locally on your Windows PC. This Privacy Policy explains how the native desktop utility (<strong>ShellThumbs.exe</strong>), Windows Shell Extension (<strong>ShellThumbs.dll</strong>), and website handle data.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Local Processing &amp; Storage</h2>
          <p className={styles.bodyText}>
            All thumbnail generation and preview pane rendering execute locally on your CPU and GPU. ShellThumbs stores only local configuration and optional diagnostic metadata on your machine:
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>User Preferences:</strong> Extension toggles, theme selection, and file size limits are stored exclusively in the Windows Registry under <code>HKEY_CURRENT_USER\Software\ShellThumbs</code>.
            </li>
            <li className={styles.listItem}>
              <strong>Diagnostics Log (Optional):</strong> When enabled, skip reasons and render errors are written locally to <code>%LOCALAPPDATA%\ShellThumbs\diagnostics.log</code> and can be cleared at any time inside the app. File contents are never logged.
            </li>
            <li className={styles.listItem}>
              <strong>Remote Markdown Assets (Optional):</strong> In Markdown previews, remote images are only fetched if explicitly present in a document you open (and GitHub-hosted assets can be disabled in Customizations).
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>3. Network Activity &amp; Store Purchases</h2>
          <p className={styles.bodyText}>
            ShellThumbs does not run background services or phone home:
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Update Check (GitHub Release):</strong> Only the manual &ldquo;Check for Updates&rdquo; button in Settings &rarr; About queries <code>api.github.com</code> to check the latest public release tag.
            </li>
            <li className={styles.listItem}>
              <strong>Microsoft Store Edition:</strong> Purchases and automatic updates are handled directly by Microsoft through the Microsoft Store. We never collect, see, or store your payment details or Microsoft account information.
            </li>
          </ul>
        </section>

        <div className={styles.callout}>
          <h3 className={styles.calloutTitle}>
            <ShieldCheck size={16} className={styles.calloutIcon} />
            <span>Zero Telemetry &amp; Zero Data Collection</span>
          </h3>
          <p className={styles.calloutBody}>
            ShellThumbs contains zero analytics SDKs, zero crash-reporting pings, zero ads, and zero tracking cookies. Your files, filenames, paths, and directory structures are never transmitted to external servers.
          </p>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Contact</h2>
          <p className={styles.bodyText}>
            If you have questions regarding privacy or want to audit the source code, visit our GitHub repository at{' '}
            <a
              href="https://github.com/jishnu-kv/ShellThumbs"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              github.com/jishnu-kv/ShellThumbs
            </a>.
          </p>
        </section>
      </article>
    </div>
  )
}
