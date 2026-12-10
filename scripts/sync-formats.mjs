import fs from 'node:fs'
import path from 'node:path'

const WEBSITE_ROOT = path.resolve(import.meta.dirname, '..')
const LOCAL_FORMATS_PATH = path.resolve(WEBSITE_ROOT, '../ShellThumbs/docs/formats.json')
const REMOTE_FORMATS_URL =
  process.env.SHELLTHUMBS_FORMATS_URL ||
  'https://raw.githubusercontent.com/jishnu-kv/ShellThumbs/main/docs/formats.json'
const OUT_PATH = path.resolve(WEBSITE_ROOT, 'src/data/formats.generated.json')

async function main() {
  let raw = null
  if (!process.env.CI && fs.existsSync(LOCAL_FORMATS_PATH)) {
    raw = fs.readFileSync(LOCAL_FORMATS_PATH, 'utf8')
    console.log(`[sync-formats] Using local ${LOCAL_FORMATS_PATH}`)
  } else {
    console.log(`[sync-formats] Fetching ${REMOTE_FORMATS_URL}`)
    const res = await fetch(REMOTE_FORMATS_URL)
    if (!res.ok) {
      if (fs.existsSync(OUT_PATH)) {
        console.warn(`[sync-formats] Remote fetch failed (${res.status}); keeping existing ${OUT_PATH}`)
        return
      }
      throw new Error(`Failed to fetch ${REMOTE_FORMATS_URL}: HTTP ${res.status}`)
    }
    raw = await res.text()
  }

  JSON.parse(raw)
  fs.writeFileSync(OUT_PATH, raw, 'utf8')
  console.log(`[sync-formats] Wrote ${OUT_PATH}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
