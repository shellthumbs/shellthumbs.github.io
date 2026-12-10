import { useState, useMemo } from 'react'
import {
  CODE_EXTENSION_COUNT,
  CODE_EXTENSIONS,
  FORMATS,
  type CodeGroupKey,
  type FormatItem,
} from '@/data/formats'
import { SearchField } from '@/components/ui/SearchField'
import SegmentedControl from '@/components/ui/SegmentedControl'
import ChipGroup, { type ChipOption } from '@/components/ui/ChipGroup'
import { SortableDataTable, type DataColumn } from '@/components/ui/SortableDataTable'
import { Eye, Image } from 'lucide-react'
import styles from './FormatsPage.module.css'

type CategoryFilter = 'all' | '3d' | 'cad' | 'design' | 'photo' | 'raw' | 'cnc' | 'docs' | 'font' | 'code'
type CapabilityFilter = 'all' | 'thumb' | 'preview'

const CATEGORY_OPTIONS: ChipOption[] = [
  { value: 'all', label: 'All Formats' },
  { value: '3d', label: '3D Models & Meshes' },
  { value: 'cad', label: 'CAD & Engineering' },
  { value: 'design', label: 'Design, Vectors & SVG' },
  { value: 'photo', label: 'Raster Images & Media' },
  { value: 'raw', label: 'Camera RAW' },
  { value: 'cnc', label: 'CNC & 3D Printing' },
  { value: 'docs', label: 'Documents & Tabular' },
  { value: 'font', label: 'Typography & Fonts' },
]

const CAPABILITY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'thumb', label: 'Thumbnail' },
  { value: 'preview', label: 'Preview Pane' },
]

const CODE_GROUP_COUNTS = {
  programming: CODE_EXTENSIONS.filter((c) => c.group === 'programming').length,
  shell: CODE_EXTENSIONS.filter((c) => c.group === 'shell').length,
  config: CODE_EXTENSIONS.filter((c) => c.group === 'config').length,
}

const CODE_PRESETS: ChipOption[] = [
  { value: 'all', label: `All (${CODE_EXTENSION_COUNT})` },
  { value: 'programming', label: `Programming Languages (${CODE_GROUP_COUNTS.programming})` },
  { value: 'shell', label: `Command & Shell Scripts (${CODE_GROUP_COUNTS.shell})` },
  { value: 'config', label: `Configuration & Data (${CODE_GROUP_COUNTS.config})` },
]

interface FormatRow extends Record<string, unknown> {
  ext: string
  name: string
  categoryName: string
  capabilities: string
  thumbnail: boolean
  preview: boolean
}

interface CodeRow extends Record<string, unknown> {
  ext: string
  name: string
  group: string
  capabilities: string
}

const FORMAT_COLUMNS: DataColumn<FormatRow>[] = [
  {
    key: 'ext',
    label: 'Extension',
    width: 120,
    render: (val) => <span className={styles.extPill}>{String(val)}</span>,
  },
  {
    key: 'name',
    label: 'Format',
  },
  {
    key: 'categoryName',
    label: 'Category',
  },
  {
    key: 'capabilities',
    label: 'Capabilities',
    render: (_val, row) => (
      <div className={styles.capBadges}>
        {row.thumbnail && (
          <span className={styles.capTag}>
            <Image size={12} />
            <span>Thumbnail</span>
          </span>
        )}
        {row.preview && (
          <span className={`${styles.capTag} ${styles.capTagPreview}`}>
            <Eye size={12} />
            <span>Preview</span>
          </span>
        )}
      </div>
    ),
  },
]

const CODE_COLUMNS: DataColumn<CodeRow>[] = [
  {
    key: 'ext',
    label: 'Extension',
    width: 120,
    render: (val) => <span className={styles.extPill}>{String(val)}</span>,
  },
  {
    key: 'name',
    label: 'Format',
  },
  {
    key: 'group',
    label: 'Category',
  },
  {
    key: 'capabilities',
    label: 'Capabilities',
    render: () => (
      <div className={styles.capBadges}>
        <span className={`${styles.capTag} ${styles.capTagPreview}`}>
          <Eye size={12} />
          <span>Preview</span>
        </span>
      </div>
    ),
  },
]

export function FormatsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all')
  const [capFilter, setCapFilter] = useState<CapabilityFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [codeQuery, setCodeQuery] = useState('')
  const [codePreset, setCodePreset] = useState<'all' | CodeGroupKey>('all')

  const formatRows = useMemo<FormatRow[]>(() => {
    if (activeCategory === 'code') return []
    const q = searchQuery.toLowerCase().trim()
    return FORMATS.filter((item: FormatItem) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      const matchesCap =
        capFilter === 'all' ||
        (capFilter === 'thumb' && item.thumbnail) ||
        (capFilter === 'preview' && item.preview)
      const matchesSearch =
        !q ||
        item.ext.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q)
      return matchesCategory && matchesCap && matchesSearch
    }).map((item) => ({
      ext: item.ext,
      name: item.name,
      categoryName: item.categoryName,
      capabilities: `${item.thumbnail ? 'Thumbnail' : ''} ${item.preview ? 'Preview' : ''}`.trim(),
      thumbnail: item.thumbnail,
      preview: item.preview,
    }))
  }, [activeCategory, capFilter, searchQuery])

  const codeRows = useMemo<CodeRow[]>(() => {
    let list = CODE_EXTENSIONS
    if (codeQuery.trim()) {
      const q = codeQuery.toLowerCase().trim()
      list = list.filter((item) => item.ext.toLowerCase().includes(q) || item.groupName.toLowerCase().includes(q))
    } else if (codePreset !== 'all') {
      list = list.filter((item) => item.group === codePreset)
    }

    return list.map((item) => ({
      ext: item.ext,
      name: 'Source Code / Script',
      group: item.groupName,
      capabilities: 'Preview',
    }))
  }, [codePreset, codeQuery])

  return (
    <div className={`page-container ${styles.page}`}>
      {/* Page Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Supported formats</h1>
      </div>

      {/* Full-Width Aligned Filter Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarTop}>
          <div className={styles.searchWrapper}>
            <SearchField
              label="Search formats"
              value={searchQuery}
              onValueChange={setSearchQuery}
              placeholder="Search .dxf, .step, .psd..."
            />
          </div>

          {activeCategory !== 'code' && (
            <SegmentedControl
              label="Filter by capability"
              options={CAPABILITY_OPTIONS}
              value={capFilter}
              onValueChange={(val) => setCapFilter(val as CapabilityFilter)}
            />
          )}
        </div>

        <ChipGroup
          label="Format categories"
          multiple={false}
          options={CATEGORY_OPTIONS}
          value={[activeCategory]}
          onValueChange={(vals) => {
            const next = (vals[0] as CategoryFilter | undefined) ?? 'all'
            setActiveCategory(next)
          }}
        />
      </div>

      {/* Primary Formats Sortable Data Table */}
      {activeCategory !== 'code' && (
        <SortableDataTable
          rows={formatRows}
          columns={FORMAT_COLUMNS}
          rowKey="ext"
          caption="Supported file formats"
          emptyMessage={`No formats matching "${searchQuery}"`}
          defaultSort={{ key: 'categoryName', direction: 'asc' }}
        />
      )}

      {/* Developer Code Extensions Table */}
      {(activeCategory === 'all' || activeCategory === 'code') && (
        <section className={styles.codeSection}>
          <div className={styles.codeHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h3 className={styles.codeHeading}>Developer Code &amp; Scripts</h3>
              <span className={styles.countBadge}>{codeRows.length}</span>
            </div>

            <div className={styles.codeSearchBox}>
              <SearchField
                label="Filter code extensions"
                value={codeQuery}
                onValueChange={setCodeQuery}
                placeholder="Search .py, .rs, .json..."
              />
            </div>
          </div>

          <ChipGroup
            label="Code language presets"
            multiple={false}
            options={CODE_PRESETS}
            value={[codeQuery ? 'all' : codePreset]}
            onValueChange={(vals) => {
              const next = (vals[0] as 'all' | CodeGroupKey | undefined) ?? 'all'
              setCodePreset(next)
              setCodeQuery('')
            }}
          />

          <SortableDataTable
            rows={codeRows}
            columns={CODE_COLUMNS}
            rowKey="ext"
            caption="Supported developer code and script extensions"
            emptyMessage={`No extensions matching "${codeQuery}"`}
            defaultSort={{ key: 'ext', direction: 'asc' }}
          />
        </section>
      )}
    </div>
  )
}
