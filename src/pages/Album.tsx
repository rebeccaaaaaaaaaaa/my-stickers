import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { StickerCard } from '@/components/StickerCard'
import type { StickerStatus } from '@/types'

const FILTERS: { label: string; value: 'all' | StickerStatus }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Tenho', value: 'have' },
  { label: 'Faltando', value: 'missing' },
  { label: 'Repetidas', value: 'duplicate' },
]

export function Album() {
  const { stickers } = useCollectionStore()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | StickerStatus>('all')
  const [compact, setCompact] = useState(true)

  const all = useMemo(() => Object.values(stickers), [stickers])

  const filtered = useMemo(() => {
    return all.filter((s) => {
      const matchFilter = filter === 'all' || s.status === filter
      const matchSearch = !search || s.id.toLowerCase().includes(search.toLowerCase()) || s.country.toLowerCase().includes(search.toLowerCase())
      return matchFilter && matchSearch
    })
  }, [all, filter, search])

  const counts = useMemo(() => ({
    all: all.length,
    have: all.filter((s) => s.status === 'have').length,
    missing: all.filter((s) => s.status === 'missing').length,
    duplicate: all.filter((s) => s.status === 'duplicate').length,
  }), [all])

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-black text-white">Álbum Completo</h1>
        <button
          onClick={() => setCompact((v) => !v)}
          className="btn-secondary text-xs"
        >
          {compact ? 'Grade' : 'Compacto'}
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar figurinha ou país... ex: BRA3"
          className="input-field pl-9"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              filter === value
                ? 'bg-brasil-yellow text-gray-950'
                : 'bg-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            {label} ({counts[value]})
          </button>
        ))}
      </div>

      {/* Grid */}
      <p className="text-xs text-gray-600">{filtered.length} figurinha(s)</p>
      <div className={
        compact
          ? 'flex flex-wrap gap-1.5'
          : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'
      }>
        {filtered.map((s) => (
          <StickerCard key={s.id} sticker={s} compact={compact} />
        ))}
      </div>
    </div>
  )
}
