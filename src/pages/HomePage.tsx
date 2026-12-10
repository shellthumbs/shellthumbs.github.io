import { useRouter } from '@/context/RouterContext'
import { CODE_EXTENSION_COUNT, PRIMARY_FORMAT_COUNT } from '@/data/formats'
import { Button } from '@/components/ui/Button'
import { StatsBand } from '@/components/ui/StatsBand'
import { CtaSection } from '@/components/ui/CtaSection'
import { ExplorerDemo } from '@/components/ExplorerDemo'
import { ImageCompare } from '@/components/ui/ImageCompare'
import {
  Cpu,
  Layers,
  FileCode,
  ShieldCheck,
  Zap,
  Box,
} from 'lucide-react'
import styles from './HomePage.module.css'

export function HomePage() {
  const { navigate } = useRouter()

  const stats = [
    {
      value: PRIMARY_FORMAT_COUNT,
      label: 'Primary formats',
      detail: '3D, CAD, vector, RAW, and CNC',
    },
    {
      value: 636,
      label: 'Code extensions',
      detail: 'Syntax-highlighted preview pane',
    },
    {
      value: 4.1,
      suffix: ' MB',
      label: 'Lightweight app',
      detail: 'Zero dependencies, single native binary',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Offline & private',
      detail: 'Zero telemetry, zero network calls',
    },
  ]

  return (
    <div className={`page-container ${styles.home}`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeDot} />
          <span>Now available for Windows 11 &amp; Windows 10</span>
        </div>

        <h1 className={styles.heroTitle}>
          Fast, native previews for every file in{' '}
          <span className={styles.heroTitleAccent}>Windows Explorer</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Fast thumbnail generation and interactive preview pane rendering for {PRIMARY_FORMAT_COUNT} primary 3D, CAD, vector, RAW, and CNC formats — plus {CODE_EXTENSION_COUNT} code extensions.
        </p>

        <div className={styles.heroActions}>
          <Button
            size="lg"
            onClick={() => navigate('/downloads')}
          >
            Download for Windows
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/formats')}
          >
            Explore all {PRIMARY_FORMAT_COUNT} formats
          </Button>
        </div>

        {/* Live Explorer Demo */}
        <div className={styles.demoWrapper}>
          <ExplorerDemo />
        </div>
      </section>

      {/* Stats Band */}
      <section>
        <StatsBand
          stats={stats}
          layout="divided"
          duration={1.2}
        />
      </section>

      {/* Before & After Comparison */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Before &amp; After in File Explorer</h2>
          <p className={styles.sectionSubtitle}>
            Drag the slider to compare default File Explorer icons with ShellThumbs thumbnails and previews.
          </p>
        </div>
        <div className={styles.demoWrapper}>
          <ImageCompare
            beforeSrc="/assets/without_shellthumbs.webp"
            afterSrc="/assets/with_shellthumbs.webp"
          />
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Engineered for pure speed and reliability</h2>
          <p className={styles.sectionSubtitle}>
            Native C++23 COM in-process server with Direct3D 11 and Direct2D hardware pipelines.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <Box size={20} />
            </div>
            <h3 className={styles.bentoTitle}>Direct3D 11 Hardware Meshes</h3>
            <p className={styles.bentoDesc}>
              Renders OBJ, STL, GLB, GLTF, FBX, 3DS, PLY, and USDZ directly on your GPU with smooth vertex normals and realistic studio lighting.
            </p>
          </div>

          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <Layers size={20} />
            </div>
            <h3 className={styles.bentoTitle}>Direct2D Vector Precision</h3>
            <p className={styles.bentoDesc}>
              Native vector rendering for SVG and AutoCAD DXF with sub-pixel antialiasing and automatic color-space sanitization.
            </p>
          </div>

          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <FileCode size={20} />
            </div>
            <h3 className={styles.bentoTitle}>DirectWrite Code Engine</h3>
            <p className={styles.bentoDesc}>
              Instant preview pane rendering for 636 programming languages with syntax highlighting, line numbers, and dark mode theme alignment.
            </p>
          </div>

          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <Zap size={20} />
            </div>
            <h3 className={styles.bentoTitle}>Sub-Millisecond Thumbnailing</h3>
            <p className={styles.bentoDesc}>
              Zero runtime reflection, zero .NET garbage collection pauses, and hand-crafted binary decoders tailored for maximum I/O throughput.
            </p>
          </div>

          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <Cpu size={20} />
            </div>
            <h3 className={styles.bentoTitle}>Process Isolation Architecture</h3>
            <p className={styles.bentoDesc}>
              Shell preview handlers run isolated inside Windows' dedicated surrogate host (prevhost.exe), protecting File Explorer from unexpected crashes.
            </p>
          </div>

          <div className={styles.bentoCard}>
            <div className={styles.bentoIconWrapper}>
              <ShieldCheck size={20} />
            </div>
            <h3 className={styles.bentoTitle}>Zero Telemetry, 100% Offline</h3>
            <p className={styles.bentoDesc}>
              Your proprietary CAD blueprints, 3D assets, and confidential source code never leave your machine. No accounts, no network access.
            </p>
          </div>
        </div>
      </section>

      {/* Engine Architecture */}
      <section className={styles.bentoSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Native Engine Architecture</h2>
          <p className={styles.sectionDesc}>
            Same full format coverage across both the open-source GitHub release and Supporter Edition.
          </p>
        </div>
        <div className={styles.bentoGrid}>
          <div className={styles.bentoCard}>
            <h3 className={styles.bentoTitle}>Direct3D 11 Pipeline</h3>
            <p className={styles.bentoDesc}>
              Hardware-accelerated 3D mesh rendering, bounding-box centering, and interactive orbit/pan/zoom for .obj, .fbx, .glb, .stl, .step, and .blend.
            </p>
          </div>
          <div className={styles.bentoCard}>
            <h3 className={styles.bentoTitle}>Direct2D &amp; DirectWrite</h3>
            <p className={styles.bentoDesc}>
              Crisp vector SVG/PDF rasterization, GFM Markdown rendering, virtualized CSV/TSV grids, and Windows Font Viewer waterfall specimens.
            </p>
          </div>
          <div className={styles.bentoCard}>
            <h3 className={styles.bentoTitle}>Surrogate Isolation</h3>
            <p className={styles.bentoDesc}>
              Preview handlers run safely inside prevhost.exe with per-extension HKCU registration — zero background daemons or thumbcache hijacking.
            </p>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section>
        <CtaSection
          variant="centered"
          title="Experience your files at full speed"
          description="Install ShellThumbs today from GitHub Releases or Windows Package Manager."
          primaryAction={{
            label: 'Download Installer',
            href: 'https://github.com/jishnu-kv/ShellThumbs/releases/latest/download/ShellThumbsSetup.exe',
          }}
          secondaryAction={{
            label: 'Download Free Release',
            onClick: () => navigate('/downloads'),
          }}
          note="Compatible with Windows 11 and Windows 10 (x64 / ARM64)"
          faces={[]}
        />
      </section>
    </div>
  )
}
