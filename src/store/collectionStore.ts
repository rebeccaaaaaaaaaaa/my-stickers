import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Sticker, StickerStatus, AlbumStats, Group } from '@/types'
import { generateAlbum, COUNTRIES, ALBUM_TOTAL } from '@/data/album'
import { buildUserCollection } from '@/data/userSeed'

interface CollectionStore {
  stickers: Record<string, Sticker>
  darkMode: boolean

  // Actions
  setStatus: (id: string, status: StickerStatus, count?: number) => void
  bulkImport: (codes: string[], status: StickerStatus) => void
  resetAll: () => void
  toggleDarkMode: () => void

  // Derived
  getStats: () => AlbumStats
  getByCountry: (code: string) => Sticker[]
  getByStatus: (status: StickerStatus) => Sticker[]
  search: (term: string) => Sticker[]
}

export const useCollectionStore = create<CollectionStore>()(
  persist(
    (set, get) => ({
      stickers: buildUserCollection(),
      darkMode: true,

      resetAll() {
        set({ stickers: buildUserCollection() })
      },

      setStatus(id, status, count = 1) {
        set((s) => ({
          stickers: {
            ...s.stickers,
            [id]: { ...s.stickers[id], status, duplicateCount: status === 'duplicate' ? count : 0 },
          },
        }))
      },

      bulkImport(codes, status) {
        const album = get().stickers
        const updates: Record<string, Sticker> = {}
        for (const raw of codes) {
          const id = raw.trim().toUpperCase()
          if (album[id]) {
            const existing = album[id]
            updates[id] = status === 'duplicate'
              ? { ...existing, status: 'duplicate', duplicateCount: (existing.duplicateCount || 0) + 1 }
              : { ...existing, status, duplicateCount: 0 }
          }
        }
        set((s) => ({ stickers: { ...s.stickers, ...updates } }))
      },

      toggleDarkMode() {
        set((s) => ({ darkMode: !s.darkMode }))
      },

      getStats(): AlbumStats {
        const all = Object.values(get().stickers)
        const have = all.filter((s) => s.status === 'have' || s.status === 'duplicate').length
        const missing = all.filter((s) => s.status === 'missing').length
        const duplicates = all.reduce((acc, s) => acc + (s.duplicateCount || 0), 0)

        const byGroup = {} as Record<Group, { total: number; have: number }>
        const byCountry: AlbumStats['byCountry'] = {}

        for (const s of all) {
          // by group
          if (!byGroup[s.group]) byGroup[s.group] = { total: 0, have: 0 }
          byGroup[s.group].total++
          if (s.status !== 'missing') byGroup[s.group].have++

          // by country
          if (s.countryCode === 'SPEC') continue
          if (!byCountry[s.countryCode]) {
            const def = COUNTRIES[s.countryCode]
            byCountry[s.countryCode] = {
              code: s.countryCode,
              name: s.country,
              flagCode: s.flagCode,
              group: s.group,
              total: 0, have: 0, missing: 0, duplicates: 0,
            }
          }
          byCountry[s.countryCode].total++
          if (s.status === 'have') byCountry[s.countryCode].have++
          else if (s.status === 'missing') byCountry[s.countryCode].missing++
          else if (s.status === 'duplicate') {
            byCountry[s.countryCode].have++
            byCountry[s.countryCode].duplicates += s.duplicateCount
          }
        }

        return {
          total: ALBUM_TOTAL,
          have,
          missing,
          duplicates,
          completionPct: Math.round((have / ALBUM_TOTAL) * 1000) / 10,
          byGroup,
          byCountry,
        }
      },

      getByCountry(code) {
        return Object.values(get().stickers).filter((s) => s.countryCode === code)
      },

      getByStatus(status) {
        return Object.values(get().stickers).filter((s) => s.status === status)
      },

      search(term) {
        const t = term.toUpperCase()
        return Object.values(get().stickers).filter(
          (s) => s.id.includes(t) || s.country.toUpperCase().includes(t)
        )
      },
    }),
    {
      name: 'panini-wc2026',
      version: 2,
      migrate() {
        return { stickers: buildUserCollection(), darkMode: true }
      },
    }
  )
)
