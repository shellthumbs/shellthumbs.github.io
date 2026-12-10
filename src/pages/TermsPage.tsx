import { ShieldAlert } from 'lucide-react'
import styles from './LegalPage.module.css'

export function TermsPage() {
  return (
    <div className={`page-container ${styles.page}`}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1 className={styles.title}>Terms &amp; Conditions</h1>
          <p className={styles.updated}>Last updated: December 1, 2026</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Agreement to Terms</h2>
          <p className={styles.bodyText}>
            By downloading, installing, or using ShellThumbs (the &ldquo;Software&rdquo;), you agree to be bound by these Terms &amp; Conditions. If you do not agree to these terms, do not install or use the Software.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>2. License &amp; Editions</h2>
          <p className={styles.bodyText}>
            ShellThumbs is distributed in two identical-feature editions:
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>GitHub &amp; WinGet Release (MIT License):</strong> Open-source software licensed under the MIT License. You may use, copy, modify, merge, publish, and distribute the source code and binaries subject to the terms of the MIT License.
            </li>
            <li className={styles.listItem}>
              <strong>Microsoft Store Edition:</strong> A paid convenience package ($9.99 one-time purchase) providing Microsoft-signed MSIX packaging and automatic Store background updates across up to 10 Windows devices linked to your Microsoft account.
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>3. System Integration &amp; Usage</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Per-User Registration:</strong> ShellThumbs registers COM Thumbnail Providers and Preview Handlers under <code>HKEY_CURRENT_USER</code> without requiring administrator privileges.
            </li>
            <li className={styles.listItem}>
              <strong>Refunds (Microsoft Store):</strong> Purchases made via the Microsoft Store are governed by Microsoft&apos;s standard digital goods refund policy through your Microsoft account order history.
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Disclaimer of Warranties</h2>
          <p className={styles.bodyText}>
            The Software is provided &ldquo;as is&rdquo;, without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose, and non-infringement. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability arising from the use of the Software.
          </p>
        </section>

        <div className={styles.callout}>
          <h3 className={styles.calloutTitle}>
            <ShieldAlert size={16} className={styles.calloutIcon} />
            <span>Code Signing Notice (GitHub Release)</span>
          </h3>
          <p className={styles.calloutBody}>
            The standalone GitHub executable is currently unsigned, which may trigger a Windows SmartScreen prompt on first launch. The Microsoft Store edition is signed and verified by Microsoft.
          </p>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Changes to Terms</h2>
          <p className={styles.bodyText}>
            We may update these Terms &amp; Conditions or modify supported file formats over time. Any updates will be published on this page with a revised &ldquo;Last updated&rdquo; date.
          </p>
        </section>
      </article>
    </div>
  )
}
