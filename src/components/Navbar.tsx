import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@/context/RouterContext'
import { ExternalLink, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Formats', href: '/formats' },
  { label: 'Download', href: '/downloads' },
]

const STORE_URL = 'https://apps.microsoft.com/detail/9N7CGP28BHVZ'
const GITHUB_URL = 'https://github.com/jishnu-kv/ShellThumbs'

export function Navbar() {
  const { path, navigate } = useRouter()
  const navListRef = useRef<HTMLUListElement>(null)
  const textRefs = useRef<Record<string, HTMLSpanElement | null>>({})
  const [mobileOpen, setMobileOpen] = useState(false)
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  })

  useEffect(() => {
    const updateIndicator = () => {
      const listEl = navListRef.current
      const activeTextEl = textRefs.current[path]
      if (!listEl || !activeTextEl) {
        setIndicator((prev) => ({ ...prev, visible: false }))
        return
      }
      const listRect = listEl.getBoundingClientRect()
      const textRect = activeTextEl.getBoundingClientRect()
      setIndicator({
        left: textRect.left - listRect.left,
        width: textRect.width,
        visible: true,
      })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [path])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const goTo = (href: string) => {
    setMobileOpen(false)
    navigate(href)
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.bar}>
            <div className={styles.brandSlot}>
              <a
                href="/"
                className={styles.brand}
                onClick={(e) => {
                  e.preventDefault()
                  goTo('/')
                }}
              >
                <img src="/logo.svg" alt="" width={28} height={28} className={styles.brandMark} />
                <span>ShellThumbs</span>
              </a>
            </div>

            <nav className={styles.nav} aria-label="Main navigation">
              <ul ref={navListRef} className={styles.navList}>
                {NAV_LINKS.map((link) => {
                  const active = path === link.href
                  return (
                    <li key={link.href} className={styles.navCell}>
                      <a
                        href={link.href}
                        className={styles.navItem}
                        data-active={active ? 'true' : undefined}
                        onClick={(e) => {
                          e.preventDefault()
                          goTo(link.href)
                        }}
                      >
                        <span
                          ref={(el) => {
                            textRefs.current[link.href] = el
                          }}
                        >
                          {link.label}
                        </span>
                      </a>
                    </li>
                  )
                })}
                <li className={styles.navCell}>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={styles.navItem}>
                    <span>GitHub</span>
                    <ExternalLink size={12} />
                  </a>
                </li>
                <span
                  aria-hidden="true"
                  className={styles.indicator}
                  style={{
                    left: indicator.left,
                    width: indicator.width,
                    opacity: indicator.visible ? 1 : 0,
                  }}
                />
              </ul>
            </nav>

            <div className={styles.actions}>
              <Button variant="primary" size="sm" onClick={() => window.open(STORE_URL, '_blank')}>
                Get from Store
              </Button>
            </div>

            <button
              type="button"
              className={styles.menuButton}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sidebar */}
      <div
        className={styles.drawerBackdrop}
        data-open={mobileOpen ? 'true' : 'false'}
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={styles.drawer}
        data-open={mobileOpen ? 'true' : 'false'}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
      >
        <div className={styles.drawerHeader}>
          <a
            href="/"
            className={styles.brand}
            onClick={(e) => {
              e.preventDefault()
              goTo('/')
            }}
          >
            <img src="/logo.svg" alt="" width={28} height={28} className={styles.brandMark} />
            <span>ShellThumbs</span>
          </a>
          <button
            type="button"
            className={styles.drawerClose}
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label="Mobile links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              data-active={path === link.href ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault()
                goTo(link.href)
              }}
            >
              <span>{link.label}</span>
            </a>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.drawerLink}
            onClick={() => setMobileOpen(false)}
          >
            <span>GitHub</span>
            <ExternalLink size={14} />
          </a>
        </nav>

        <div className={styles.drawerFooter}>
          <Button
            variant="primary"
            size="md"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileOpen(false)
              window.open(STORE_URL, '_blank')
            }}
          >
            Get from Microsoft Store
          </Button>
        </div>
      </aside>
    </>
  )
}
