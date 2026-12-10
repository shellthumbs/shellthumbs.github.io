import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { FaqSection } from '@/components/ui/FaqSection'
import { CODE_EXTENSION_COUNT, PRIMARY_FORMAT_COUNT } from '@/data/formats'
import { Check, Copy, Download, ExternalLink } from 'lucide-react'
import styles from './PricingPage.module.css'

const WINGET_CMD = 'winget install JishnuJithu.ShellThumbs'
const HASH_CMD = 'Get-FileHash $HOME\\Downloads\\ShellThumbsSetup.exe -Algorithm SHA256'
const FALLBACK_DOWNLOAD_URL =
  'https://github.com/jishnu-kv/ShellThumbs/releases/latest/download/ShellThumbsSetup.exe'
const RELEASES_URL = 'https://github.com/jishnu-kv/ShellThumbs/releases'
const POLAR_URL = 'https://buy.polar.sh/polar_cl_j7TlSVBLPiAIuE7qIjNquNUqzLUtsw6nAe4tp2HxrMk'
const POLAR_PORTAL_URL = 'https://polar.sh/shellthumbs/portal'

interface ReleaseAssetInfo {
  tag: string
  publishedAt: string
  assetName: string
  downloadUrl: string
  sizeLabel: string
  sha256: string
}

export function PricingPage() {
  const [copiedWinget, setCopiedWinget] = useState(false)
  const [copiedHash, setCopiedHash] = useState(false)
  const [release, setRelease] = useState<ReleaseAssetInfo>({
    tag: 'Latest Release',
    publishedAt: '',
    assetName: 'ShellThumbsSetup.exe',
    downloadUrl: FALLBACK_DOWNLOAD_URL,
    sizeLabel: '64-bit · ShellThumbsSetup.exe',
    sha256: '',
  })

  useEffect(() => {
    let active = true
    fetch('https://api.github.com/repos/jishnu-kv/ShellThumbs/releases/latest')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return
        const assets = Array.isArray(data.assets) ? data.assets : []
        const setupAsset = assets.find(
          (a: { name?: string }) => typeof a.name === 'string' && a.name.toLowerCase() === 'shellthumbssetup.exe',
        )
        const exeAsset = assets.find(
          (a: { name?: string }) => typeof a.name === 'string' && a.name.toLowerCase() === 'shellthumbs.exe',
        )
        const chosen = setupAsset || exeAsset
        const assetName = chosen?.name || 'ShellThumbsSetup.exe'
        const dateStr = data.published_at
          ? new Date(data.published_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : ''
        const mb = chosen?.size ? `${(chosen.size / (1024 * 1024)).toFixed(1)} MB` : ''
        const digest = typeof chosen?.digest === 'string' ? chosen.digest.replace(/^sha256:/i, '') : ''
        setRelease({
          tag: data.tag_name || 'Latest Release',
          publishedAt: dateStr,
          assetName,
          downloadUrl: chosen?.browser_download_url || FALLBACK_DOWNLOAD_URL,
          sizeLabel: mb ? `64-bit · ${assetName} · ${mb}` : `64-bit · ${assetName}`,
          sha256: digest,
        })
      })
      .catch(() => {
        // Keep fallback URL if GitHub API is unreachable
      })
    return () => {
      active = false
    }
  }, [])

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text)
      setter(true)
      window.setTimeout(() => setter(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const pricingFaq = [
    {
      question: 'Are any formats locked behind a paywall in the GitHub release?',
      answer: `No. Both the free GitHub/WinGet release and the paid Supporter Edition unlock all ${PRIMARY_FORMAT_COUNT} primary formats and ${CODE_EXTENSION_COUNT} code extensions.`,
    },
    {
      question: 'Why does the Polar.sh Supporter Edition cost $9.99?',
      answer:
        'ShellThumbs is open source and free on GitHub and WinGet. Purchasing the Supporter Edition ($9.99 one-time via Polar.sh, no subscriptions) directly funds ongoing development and includes lifetime updates through the Polar Customer Portal.',
    },
    {
      question: 'What is the difference between ShellThumbsSetup.exe and the Supporter Edition?',
      answer:
        'They ship the exact same native x64 binary with zero telemetry and built-in SHA-256 verified auto-updates.',
    },
    {
      question: 'What is the status of the Microsoft Store release?',
      answer:
        'Microsoft Store distribution is currently pending. In the meantime, you can install the free GitHub/WinGet release or purchase the Supporter Edition via Polar.sh.',
    },
  ]

  return (
    <div className={`page-container ${styles.page}`}>
      {/* Hero + Split Download Card */}
      <section className={styles.heroSection}>
        <span className={styles.versionMeta}>
          {release.publishedAt ? `${release.tag} · ${release.publishedAt}` : `${release.tag} · MIT Open Source`}
        </span>
        <h1 className={styles.title}>Download ShellThumbs</h1>
        <p className={styles.subtitle}>
          Every format is unlocked in the open-source GitHub &amp; WinGet release. Choose the Supporter Edition on Polar.sh to fund ongoing development.
        </p>

        <div className={styles.downloadStack}>
          {/* Split Card: GitHub Left, Polar.sh Supporter Edition Right */}
          <div className={styles.splitCard}>
            <div className={styles.splitPane}>
              <div className={styles.paneHeader}>
                <div>
                  <h2 className={styles.paneTitle}>GitHub</h2>
                  <p className={styles.paneSub}>{release.sizeLabel}</p>
                </div>
                <span className={styles.paneMeta}>$0 · Free</span>
              </div>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  window.location.href = release.downloadUrl
                }}
              >
                <Download size={16} />
                <span>Download Installer</span>
              </Button>
            </div>

            <div className={styles.splitPane}>
              <div className={styles.paneHeader}>
                <div>
                  <h2 className={styles.paneTitle}>Supporter Edition</h2>
                  <p className={styles.paneSub}>Polar.sh · Official Installer &amp; Portal</p>
                </div>
                <span className={styles.paneMeta}>$9.99</span>
              </div>
              <Button size="lg" onClick={() => window.open(POLAR_URL, '_blank')}>
                <span>Get via Polar.sh</span>
                <ExternalLink size={15} />
              </Button>
            </div>
          </div>

          <p className={styles.releaseNoteLine}>
            Windows 10 &amp; 11 (x64) ·{' '}
            <a href={RELEASES_URL} target="_blank" rel="noreferrer" className={styles.inlineLink}>
              Release notes
            </a>{' '}
            ·{' '}
            <a href={POLAR_PORTAL_URL} target="_blank" rel="noreferrer" className={styles.inlineLink}>
              Customer Portal
            </a>
          </p>

          {/* Microsoft Store Pending Card */}
          <div className={styles.wingetCard}>
            <div className={styles.wingetHeader}>
              <h3 className={styles.wingetTitle}>Microsoft Store</h3>
              <span className={styles.wingetMeta}>Pending</span>
            </div>
            <p className={styles.noticeBody}>
              Microsoft Store MSIX packaging is currently pending. Use the GitHub installer, WinGet, or Polar.sh Supporter Edition above.
            </p>
          </div>

          {/* Separate WinGet Card */}
          <div className={styles.wingetCard}>
            <div className={styles.wingetHeader}>
              <h3 className={styles.wingetTitle}>Install via WinGet</h3>
              <span className={styles.wingetMeta}>Windows Package Manager</span>
            </div>
            <div className={styles.commandBox}>
              <code className={styles.commandText}>{WINGET_CMD}</code>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() => copyText(WINGET_CMD, setCopiedWinget)}
                aria-label="Copy WinGet command"
                title={copiedWinget ? 'Copied' : 'Copy command'}
              >
                {copiedWinget ? <Check size={15} className={styles.checkIcon} /> : <Copy size={15} />}
              </button>
            </div>
          </div>

          {/* Unsigned / SmartScreen Notice */}
          <div className={styles.noticeBox}>
            <h3 className={styles.noticeTitle}>The installer isn&apos;t code-signed yet.</h3>
            <p className={styles.noticeBody}>
              Standalone releases aren&apos;t Authenticode-signed yet, so Windows SmartScreen may ask you to confirm on first launch — click &ldquo;More info&rdquo; &rarr; &ldquo;Run anyway&rdquo;.
            </p>
          </div>
        </div>
      </section>

      {/* Verify the Download */}
      <section className={styles.verifySection}>
        <div>
          <p className={styles.verifyEyebrow}>Verify the download</p>
          <h2 className={styles.verifyTitle}>Check the file is the one we published</h2>
        </div>
        <p className={styles.verifyDesc}>
          GitHub records a SHA-256 checksum for every file attached to a release. Run the command below on your copy; the result should match character for character.
        </p>

        <div className={styles.hashCard}>
          <div>
            <div className={styles.hashFile}>{release.assetName}</div>
            <div className={styles.hashMeta}>{release.sizeLabel}</div>
          </div>
          <div className={styles.hashValue}>
            {release.sha256 ? (
              release.sha256
            ) : (
              <a href={RELEASES_URL} target="_blank" rel="noreferrer" className={styles.inlineLink}>
                View SHA-256 on GitHub Releases
              </a>
            )}
          </div>
        </div>

        <div className={styles.verifyCmdCard}>
          <span className={styles.verifyCmdLabel}>Windows · PowerShell</span>
          <div className={styles.commandBox}>
            <code className={styles.commandText}>{HASH_CMD}</code>
            <button
              type="button"
              className={styles.copyBtn}
              onClick={() => copyText(HASH_CMD, setCopiedHash)}
              aria-label="Copy PowerShell checksum command"
              title={copiedHash ? 'Copied' : 'Copy command'}
            >
              {copiedHash ? <Check size={15} className={styles.checkIcon} /> : <Copy size={15} />}
            </button>
          </div>
          <p className={styles.verifyCmdHint}>PowerShell prints the hash in capitals. Case doesn&apos;t matter.</p>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className={styles.faqSection}>
        <FaqSection
          title="Download &amp; licensing questions"
          description="Common questions about open-source releases, Polar.sh Supporter Edition, and Microsoft Store status."
          items={pricingFaq}
          variant="accordion"
        />
      </section>
    </div>
  )
}
