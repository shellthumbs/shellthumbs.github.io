import { useState, useMemo } from 'react'
import styles from './ExplorerDemo.module.css'

interface SampleFile {
  id: string
  name: string
  ext: string
  thumb: string
  prev: string
}

const FE_SAMPLE_FILES: SampleFile[] = [
  { id: 'svg', name: 'precision_vector.svg', ext: 'SVG', thumb: '/assets/renders/precision_vector_svg_thumb.png', prev: '/assets/renders/precision_vector_svg_thumb.png' },
  { id: 'psd', name: 'artwork_layers.psd', ext: 'PSD', thumb: '/assets/renders/sample_1280x853_psd_thumb.png', prev: '/assets/renders/sample_1280x853_psd_thumb.png' },
  { id: 'ai', name: 'brand_illustration.ai', ext: 'AI', thumb: '/assets/renders/6660660_ai_thumb.png', prev: '/assets/renders/6660660_ai_thumb.png' },
  { id: 'obj', name: 'Campfire_clean.OBJ', ext: 'OBJ', thumb: '/assets/renders/campfire_clean_obj_thumb.png', prev: '/assets/renders/campfire_clean_obj_thumb.png' },
  { id: 'glb', name: 'product_model.glb', ext: 'GLB', thumb: '/assets/renders/model_glb_thumb.png', prev: '/assets/renders/model_glb_thumb.png' },
  { id: 'stl', name: 'bracket_print.stl', ext: 'STL', thumb: '/assets/renders/model_2_stl_thumb.png', prev: '/assets/renders/model_2_stl_thumb.png' },
  { id: 'blend', name: 'scene_render.blend', ext: 'BLEND', thumb: '/assets/renders/blender_model_4_5_blend_thumb.png', prev: '/assets/renders/blender_model_4_5_blend_thumb.png' },
  { id: 'step', name: 'assembly_housing.step', ext: 'STEP', thumb: '/assets/renders/model_step_thumb.png', prev: '/assets/renders/model_step_thumb.png' },
  { id: 'dxf', name: 'floorplan_cad.dxf', ext: 'DXF', thumb: '/assets/renders/model_dxf_thumb.png', prev: '/assets/renders/model_dxf_thumb.png' },
  { id: 'gcode', name: 'toolpath_part.gcode', ext: 'GCODE', thumb: '/assets/renders/model_2_gcode_thumb.png', prev: '/assets/renders/model_2_gcode_thumb.png' },
  { id: 'ttf', name: 'display_font.ttf', ext: 'TTF', thumb: '/assets/renders/model_ttf_thumb.png', prev: '/assets/renders/model_ttf_thumb.png' },
  { id: 'epub', name: 'handbook.epub', ext: 'EPUB', thumb: '/assets/renders/sample1_epub_thumb.png', prev: '/assets/renders/sample1_epub_thumb.png' },
  { id: 'eps', name: 'vector_emblem.eps', ext: 'EPS', thumb: '/assets/renders/vector_emblem_eps_thumb.png', prev: '/assets/renders/vector_emblem_eps_thumb.png' },
  { id: 'cr3', name: 'photo_raw.cr3', ext: 'CR3', thumb: '/assets/renders/model_cr3_thumb.png', prev: '/assets/renders/model_cr3_thumb.png' },
  { id: 'nef', name: 'nikon_raw.nef', ext: 'NEF', thumb: '/assets/renders/model_nef_thumb.png', prev: '/assets/renders/model_nef_thumb.png' },
  { id: 'dng', name: 'digital_neg.dng', ext: 'DNG', thumb: '/assets/renders/model_dng_thumb.png', prev: '/assets/renders/model_dng_thumb.png' },
  { id: 'arw', name: 'sony_raw.arw', ext: 'ARW', thumb: '/assets/renders/model_arw_thumb.png', prev: '/assets/renders/model_arw_thumb.png' },
  { id: '3mf', name: 'enclosure.3mf', ext: '3MF', thumb: '/assets/renders/model_3mf_thumb.png', prev: '/assets/renders/model_3mf_thumb.png' },
  { id: 'hdr', name: 'studio_env.hdr', ext: 'HDR', thumb: '/assets/renders/model_hdr_thumb.png', prev: '/assets/renders/model_hdr_thumb.png' },
  { id: 'exr', name: 'compositing.exr', ext: 'EXR', thumb: '/assets/renders/model_exr_thumb.png', prev: '/assets/renders/model_exr_thumb.png' },
  { id: 'kra', name: 'Water Lily Demo.kra', ext: 'KRA', thumb: '/assets/renders/water_lily_demo_kra_thumb.png', prev: '/assets/renders/water_lily_demo_kra_thumb.png' },
  { id: 'sldprt', name: 'MANGO.sldprt', ext: 'SLDPRT', thumb: '/assets/renders/mango_sldprt_thumb.png', prev: '/assets/renders/mango_sldprt_thumb.png' },
  { id: 'fcstd', name: 'model.fcstd', ext: 'FCSTD', thumb: '/assets/renders/model_fcstd_thumb.png', prev: '/assets/renders/model_fcstd_thumb.png' },
]

export function ExplorerDemo() {
  const [selectedFile, setSelectedFile] = useState<SampleFile>(FE_SAMPLE_FILES[2]) // Default: Campfire_clean.OBJ
  const [searchQuery, setSearchQuery] = useState('')
  const [previewOpen, setPreviewOpen] = useState(true)

  const filteredFiles = useMemo(() => {
    if (!searchQuery.trim()) return FE_SAMPLE_FILES
    const q = searchQuery.toLowerCase().trim()
    return FE_SAMPLE_FILES.filter(
      (f) => f.name.toLowerCase().includes(q) || f.ext.toLowerCase().includes(q)
    )
  }, [searchQuery])

  return (
    <>
      <div className={styles.feWindow}>
      {/* 1. Top Window Titlebar & Tab Bar */}
      <div className={styles.feTitlebar}>
        <div className={styles.feTabs}>
          <div className={styles.feTab}>
            <span className={styles.feTabFolderIcon}>
              <img src="/assets/icons/folder.png" alt="" width={16} height={16} />
            </span>
            <span className={styles.feTabLabel}>Samples</span>
            <span className={styles.feTabClose} title="Close tab">
              <img src="/assets/icons/ic_fluent_dismiss_24_regular.svg" alt="" width={12} height={12} />
            </span>
          </div>
          <div className={styles.feTabAdd} title="New tab">
            <img src="/assets/icons/ic_fluent_add_24_regular.svg" alt="New tab" width={14} height={14} />
          </div>
        </div>
        <div className={styles.feWinControls}>
          <span className={styles.feWinBtn} title="Minimize">
            <img src="/assets/icons/ic_fluent_line_horizontal_1_24_regular.svg" alt="Minimize" width={12} height={12} />
          </span>
          <span className={styles.feWinBtn} title="Maximize">
            <img src="/assets/icons/ic_fluent_square_multiple_24_regular.svg" alt="Maximize" width={12} height={12} />
          </span>
          <span className={`${styles.feWinBtn} ${styles.feWinClose}`} title="Close">
            <img src="/assets/icons/ic_fluent_dismiss_24_regular.svg" alt="Close" width={12} height={12} />
          </span>
        </div>
      </div>

      {/* 2. Explorer Command & Navigation Bar */}
      <div className={styles.feNavBar}>
        <div className={styles.feNavButtons}>
          <button className={styles.feIconBtn} title="Back">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.7327 19.7905C11.0326 20.0762 11.5074 20.0646 11.7931 19.7647C12.0788 19.4648 12.0672 18.99 11.7673 18.7043L5.51587 12.7497L20.25 12.7497C20.6642 12.7497 21 12.4139 21 11.9997C21 11.5855 20.6642 11.2497 20.25 11.2497L5.51577 11.2497L11.7673 5.29502C12.0672 5.00933 12.0787 4.5346 11.7931 4.23467C11.5074 3.93475 11.0326 3.9232 10.7327 4.20889L3.31379 11.2756C3.14486 11.4365 3.04491 11.6417 3.01393 11.8551C3.00479 11.9019 3 11.9503 3 11.9997C3 12.0493 3.00481 12.0977 3.01398 12.1446C3.04502 12.3579 3.14496 12.563 3.31379 12.7238L10.7327 19.7905Z" />
            </svg>
          </button>
          <button className={`${styles.feIconBtn} ${styles.disabled}`} title="Forward">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.2673 4.20889C12.9674 3.9232 12.4926 3.93475 12.2069 4.23467C11.9212 4.5346 11.9328 5.00933 12.2327 5.29502L18.4841 11.2496H3.75C3.33579 11.2496 3 11.5854 3 11.9996C3 12.4138 3.33579 12.7496 3.75 12.7496H18.4842L12.2327 18.7043C11.9328 18.99 11.9212 19.4648 12.2069 19.7647C12.4926 20.0646 12.9674 20.0762 13.2673 19.7905L20.6862 12.7238C20.8551 12.5629 20.9551 12.3576 20.9861 12.1443C20.9952 12.0975 21 12.0491 21 11.9996C21 11.9501 20.9952 11.9016 20.986 11.8547C20.955 11.6415 20.855 11.4364 20.6862 11.2756L13.2673 4.20889Z" />
            </svg>
          </button>
          <button className={styles.feIconBtn} title="Up">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.20889 10.7327C3.9232 11.0326 3.93475 11.5074 4.23467 11.7931C4.5346 12.0788 5.00933 12.0672 5.29502 11.7673L11.2495 5.516V20.25C11.2495 20.6642 11.5853 21 11.9995 21C12.4137 21 12.7495 20.6642 12.7495 20.25V5.51565L18.7043 11.7673C18.99 12.0672 19.4648 12.0788 19.7647 11.7931C20.0646 11.5074 20.0762 11.0326 19.7905 10.7327L12.7238 3.31379C12.5627 3.14474 12.3573 3.04477 12.1438 3.01386C12.0971 3.00477 12.0489 3 11.9995 3C11.9498 3 11.9012 3.00483 11.8543 3.01406C11.6412 3.04518 11.4363 3.14509 11.2756 3.31379L4.20889 10.7327Z" />
            </svg>
          </button>
          <button className={styles.feIconBtn} title="Refresh">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4.5C7.85786 4.5 4.5 7.85786 4.5 12C4.5 16.1421 7.85786 19.5 12 19.5C16.1421 19.5 19.5 16.1421 19.5 12C19.5 11.6236 19.4723 11.2538 19.4188 10.8923C19.3515 10.4382 19.6839 10 20.1429 10C20.5138 10 20.839 10.2562 20.8953 10.6228C20.9642 11.0718 21 11.5317 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.3051 3 16.4077 3.86656 18 5.29168V4.25C18 3.83579 18.3358 3.5 18.75 3.5C19.1642 3.5 19.5 3.83579 19.5 4.25V7.25C19.5 7.66421 19.1642 8 18.75 8H15.75C15.3358 8 15 7.66421 15 7.25C15 6.83579 15.3358 6.5 15.75 6.5H17.0991C15.7609 5.25883 13.9691 4.5 12 4.5Z" />
            </svg>
          </button>
        </div>

        <div className={styles.feAddressBox}>
          <img src="/assets/icons/addressbar.desktop.svg" alt="" className={styles.feAddrIcon} />
          <span className={styles.feCrumbSep}>
            <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
          </span>

          {/* 3-dot collapsed icon: ONLY shown when screen width is low and items are hidden */}
          <span className={styles.feCrumbDots} title="Show hidden breadcrumbs">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="3" cy="8" r="1.5" />
              <circle cx="8" cy="8" r="1.5" />
              <circle cx="13" cy="8" r="1.5" />
            </svg>
          </span>
          <span className={`${styles.feCrumbSep} ${styles.crumbDotsSep}`}>
            <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
          </span>

          {/* Desktop crumbs */}
          <span className={`${styles.feCrumb} ${styles.crumbDesktop}`}>This PC</span>
          <span className={`${styles.feCrumbSep} ${styles.crumbDesktop}`}>
            <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
          </span>
          <span className={`${styles.feCrumb} ${styles.crumbDesktop}`}>New Volume (D:)</span>
          <span className={`${styles.feCrumbSep} ${styles.crumbDesktop}`}>
            <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
          </span>

          <span className={styles.feCrumb}>ShellThumbs</span>
          <span className={styles.feCrumbSep}>
            <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
          </span>
          <span className={`${styles.feCrumb} ${styles.current}`}>Samples</span>
        </div>

        <div className={styles.feSearchBox}>
          <input
            type="text"
            placeholder="Search folder"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
          <span className={styles.feSearchIcon}>
            <img src="/assets/icons/ic_fluent_search_24_regular.svg" alt="Search" width={14} height={14} />
          </span>
        </div>
      </div>

      {/* 3. Command Toolbar */}
      <div className={styles.feCommandBar}>
        <div className={styles.feCmdGroup}>
          <div className={`${styles.feCmdBtn} ${styles.primary}`}>
            <img src="/assets/icons/windows.newitem.svg" alt="New" width={16} height={16} />
            <span>New</span>
            <span className={styles.feCmdChevron}>
              <img src="/assets/icons/ic_fluent_chevron_down_24_filled.svg" alt="" width={10} height={10} />
            </span>
          </div>
          <div className={styles.feCmdSep} />
          <div className={styles.feCmdIconBtn} title="Cut">
            <img src="/assets/icons/windows.cut.svg" alt="Cut" width={16} height={16} />
          </div>
          <div className={styles.feCmdIconBtn} title="Copy">
            <img src="/assets/icons/windows.copy.svg" alt="Copy" width={16} height={16} />
          </div>
          <div className={styles.feCmdIconBtn} title="Paste">
            <img src="/assets/icons/windows.paste.svg" alt="Paste" width={16} height={16} />
          </div>
          <div className={styles.feCmdIconBtn} title="Rename">
            <img src="/assets/icons/windows.rename.svg" alt="Rename" width={16} height={16} />
          </div>
          <div className={styles.feCmdIconBtn} title="Share">
            <img src="/assets/icons/Windows.ModernShare.svg" alt="Share" width={16} height={16} />
          </div>
          <div className={styles.feCmdIconBtn} title="Delete">
            <img src="/assets/icons/windows.recycle.svg" alt="Delete" width={16} height={16} />
          </div>
          <div className={styles.feCmdSep} />
          <div className={styles.feCmdBtn}>
            <img src="/assets/icons/windows.sortbycolumn.svg" alt="Sort" width={16} height={16} />
            <span>Sort</span>
            <span className={styles.feCmdChevron}>
              <img src="/assets/icons/ic_fluent_chevron_down_24_filled.svg" alt="" width={10} height={10} />
            </span>
          </div>
          <div className={styles.feCmdBtn}>
            <img src="/assets/icons/windows.iconsize.large.svg" alt="View" width={16} height={16} />
            <span>View</span>
            <span className={styles.feCmdChevron}>
              <img src="/assets/icons/ic_fluent_chevron_down_24_filled.svg" alt="" width={10} height={10} />
            </span>
          </div>
          <div className={styles.feCmdSep} />
          <div className={styles.feCmdIconBtn} title="More options">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="3" cy="8" r="1.5" />
              <circle cx="8" cy="8" r="1.5" />
              <circle cx="13" cy="8" r="1.5" />
            </svg>
          </div>
        </div>

        <div className={`${styles.feCmdGroup} ${styles.previewToggleBtn}`}>
          <div
            className={`${styles.feCmdBtn} ${previewOpen ? styles.active : ''}`}
            onClick={() => setPreviewOpen(!previewOpen)}
            title="Toggle preview pane"
          >
            <img src="/assets/icons/windows.readingpane.svg" alt="Preview" width={16} height={16} />
            <span>Preview</span>
          </div>
        </div>
      </div>

      {/* 4. Explorer Main Body */}
      <div className={styles.feBody}>
        {/* Left Sidebar Tree */}
        <aside className={styles.feSidebar}>
          <div className={styles.feTreeSection}>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/home.png" alt="" width={16} height={16} />
              </span>
              <span>Home</span>
            </div>
          </div>
          <div className={styles.feTreeDivider} />
          <div className={styles.feTreeSection}>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_DESKTOP.svg" alt="" width={16} height={16} />
              </span>
              <span>Desktop</span>
            </div>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_DOWNLOADS.svg" alt="" width={16} height={16} />
              </span>
              <span>Downloads</span>
            </div>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_MYDOCUMENTS.svg" alt="" width={16} height={16} />
              </span>
              <span>Documents</span>
            </div>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_MYPICTURES.svg" alt="" width={16} height={16} />
              </span>
              <span>Pictures</span>
            </div>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_MYMUSIC.svg" alt="" width={16} height={16} />
              </span>
              <span>Music</span>
            </div>
            <div className={styles.feTreeItem}>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/SV_FOLDER_MYVIDEOS.svg" alt="" width={16} height={16} />
              </span>
              <span>Videos</span>
            </div>
            <div className={`${styles.feTreeItem} ${styles.active}`}>
              <span className={styles.feTreeActivePill} />
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/folder.png" alt="" width={16} height={16} />
              </span>
              <span>Samples</span>
            </div>
          </div>
          <div className={styles.feTreeDivider} />
          <div className={styles.feTreeSection}>
            {/* This PC (Parent Node with Downward Chevron) */}
            <div className={`${styles.feTreeItem} ${styles.feTreeNode}`}>
              <span className={styles.feTreeChevron}>
                <img src="/assets/icons/ic_fluent_chevron_down_24_filled.svg" alt="" width={10} height={10} />
              </span>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/this_pc.png" alt="" width={16} height={16} />
              </span>
              <span>This PC</span>
            </div>

            {/* Drives Nested Under This PC with Right Chevron */}
            <div className={`${styles.feTreeItem} ${styles.feTreeSub}`}>
              <span className={styles.feTreeChevron}>
                <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
              </span>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/cdrive.svg" alt="" width={16} height={16} />
              </span>
              <span>Local Disk (C:)</span>
            </div>

            <div className={`${styles.feTreeItem} ${styles.feTreeSub}`}>
              <span className={styles.feTreeChevron}>
                <img src="/assets/icons/ic_fluent_chevron_right_24_filled.svg" alt="" width={10} height={10} />
              </span>
              <span className={styles.feTreeIcon}>
                <img src="/assets/icons/drive.svg" alt="" width={16} height={16} />
              </span>
              <span>New Volume (D:)</span>
            </div>
          </div>
        </aside>

        {/* Center File Thumbnails Grid */}
        <main className={styles.feContentView}>
          <div className={styles.feFilesGrid}>
            {filteredFiles.map((file) => {
              const isSelected = selectedFile.id === file.id
              return (
                <div
                  key={file.id}
                  className={`${styles.feItem} ${isSelected ? styles.selected : ''}`}
                  title={file.name}
                  onClick={() => setSelectedFile(file)}
                >
                  <div className={styles.feItemThumb}>
                    <img
                      src={file.thumb}
                      alt=""
                      width={96}
                      height={96}
                      loading="lazy"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = '/assets/renders/campfire_clean_obj_thumb.png'
                      }}
                    />
                  </div>
                  <div className={styles.feItemName}>{file.name}</div>
                </div>
              )
            })}
          </div>
        </main>

        {/* Right Interactive Shell Preview Pane */}
        {previewOpen && (
          <aside className={styles.fePreviewPane}>
            <div className={styles.fePreviewCanvas}>
              <img
                key={selectedFile.id}
                src={selectedFile.prev || selectedFile.thumb}
                alt={`Preview of ${selectedFile.name}`}
                width={360}
                height={360}
              />
            </div>
          </aside>
        )}
      </div>

      {/* 5. Status Bar */}
      <div className={styles.feStatusbar}>
        <span>{filteredFiles.length} items</span>
        <div className={styles.feStatusRight}>
          <span className={styles.feStatusViewIcon} title="Details view">
            <img src="/assets/icons/windows.iconsize.details.svg" alt="Details" width={14} height={14} />
          </span>
          <span className={`${styles.feStatusViewIcon} ${styles.active}`} title="Grid view">
            <img src="/assets/icons/windows.iconsize.large.svg" alt="Large icons" width={14} height={14} />
          </span>
        </div>
      </div>
    </div>

    {/* Mobile Screen Rounded Container Image */}
    <div className={styles.feMobileContainer}>
      <img
        src="/screen/sample_2.webp"
        alt="ShellThumbs File Explorer preview"
        width={1200}
        height={750}
        className={styles.feMobileImg}
        fetchPriority="high"
      />
    </div>
  </>
  )
}
