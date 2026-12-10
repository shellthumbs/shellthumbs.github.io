import type { FaqItem } from '@/components/ui/FaqSection'
import { CODE_EXTENSION_COUNT, PRIMARY_FORMAT_COUNT } from '@/data/formats'

export const faqItems: FaqItem[] = [
  {
    question: 'Is ShellThumbs free and open source?',
    answer: `Yes. ShellThumbs is MIT-licensed open-source software on GitHub and WinGet with all ${PRIMARY_FORMAT_COUNT} primary formats and ${CODE_EXTENSION_COUNT} code extensions unlocked for free. The Supporter Edition ($9.99 one-time via Polar.sh) is an optional paid way to support ongoing development with the exact same feature set.`,
    category: 'Licensing',
  },
  {
    question: 'Does ShellThumbs connect to the internet or send my files to the cloud?',
    answer:
      'Never. All thumbnail generation and preview rendering executes locally on your PC using native C++23, Direct3D 11, and Direct2D. ShellThumbs collects zero analytics and zero telemetry. Only the optional "Check for Updates" button in the GitHub release queries api.github.com when you click it.',
    category: 'Privacy',
  },
  {
    question: 'Will ShellThumbs slow down Windows File Explorer?',
    answer:
      'No. ShellThumbs is engineered in zero-dependency native C++ for sub-millisecond generation. Thumbnail providers run on background thread pools, and preview handlers run inside Windows’ isolated surrogate process (prevhost.exe), keeping File Explorer responsive.',
    category: 'Performance',
  },
  {
    question: 'What Windows versions are supported?',
    answer:
      'ShellThumbs supports 64-bit Windows 11 (all versions) and Windows 10 (version 1809, build 17763 or newer) on x64.',
    category: 'Compatibility',
  },
  {
    question: 'What if thumbnails for other apps (.jpg, .png, .pdf) break or look wrong?',
    answer:
      'ShellThumbs registers strictly per-extension under HKCU\\Software\\Classes\\<ext>\\ShellEx without touching shared Windows AppX ProgIDs. If an older extension or system cache issue ever breaks unrelated thumbnails, run Reset-ThumbnailRegistry.ps1 from the repository root to purge rogue ProgID ShellEx keys, clear thumbcache_*.db, and restart Explorer.',
    category: 'Troubleshooting',
  },
  {
    question: 'What happens if a file is damaged or corrupted?',
    answer:
      'ShellThumbs preview handlers are isolated in Windows’ prevhost.exe surrogate process. If a corrupt CAD or 3D file causes a parser error, the surrogate process terminates harmlessly without affecting File Explorer.',
    category: 'Performance',
  },
]
