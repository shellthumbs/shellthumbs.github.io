import formatsData from '@shellthumbs-formats'

export type PrimaryCategory = '3d' | 'cad' | 'design' | 'photo' | 'raw' | 'cnc' | 'docs' | 'font'
export type CodeGroupKey = 'programming' | 'shell' | 'config'

export interface FormatItem {
  ext: string
  name: string
  badge: string
  category: PrimaryCategory | 'code'
  categoryName: string
  thumbnail: boolean
  preview: boolean
  engine: string
  description: string
  thumbImg: string
  previewImg: string
}

export interface CodeExtensionItem {
  ext: string
  group: CodeGroupKey
  groupName: string
}

export const FORMATS: FormatItem[] = formatsData.formats as FormatItem[]
export const CODE_EXTENSIONS: CodeExtensionItem[] = formatsData.codeExtensions as CodeExtensionItem[]
export const PRIMARY_FORMAT_COUNT = formatsData.primaryCount
export const CODE_EXTENSION_COUNT = formatsData.codeCount
