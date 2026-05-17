export type StickerStatus = 'have' | 'missing' | 'duplicate'

export type Group = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'Special'

export interface Sticker {
  id: string        // e.g. "BRA1", "FWC5", "PANINI"
  code: string      // same as id
  country: string   // full country name
  countryCode: string // FIFA 3-letter code
  flagCode: string  // ISO 2-letter for flagcdn
  group: Group
  status: StickerStatus
  duplicateCount: number
}

export interface CountryInfo {
  code: string      // FIFA 3-letter e.g. "BRA"
  name: string
  flagCode: string
  group: Group
  total: number
  have: number
  missing: number
  duplicates: number
}

export interface AlbumStats {
  total: number
  have: number
  missing: number
  duplicates: number
  completionPct: number
  byGroup: Record<Group, { total: number; have: number }>
  byCountry: Record<string, CountryInfo>
}

export interface CollectionState {
  stickers: Record<string, Sticker>   // keyed by sticker id
  lastUpdated: number
}
