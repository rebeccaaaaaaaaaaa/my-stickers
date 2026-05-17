import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { CountryCard } from '@/components/CountryCard'

const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const

export function Countries() {
  const { getStats } = useCollectionStore()
  const stats = getStats()
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState<string>('all')

  const countries = useMemo(() => {
    return Object.values(stats.byCountry).filter((c) => {
      const matchSearch = !search ||
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.name.toLowerCase().includes(search.toLowerCase())
      const matchGroup = group === 'all' || c.group === group
      return matchSearch && matchGroup
    }).sort((a, b) => b.have / b.total - a.have / a.total)
  }, [stats.byCountry, search, group])

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-xl font-black text-white">Seleções</h1>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar seleção..."
          className="input-field pl-9"
        />
      </div>

      {/* Group filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setGroup('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            group === 'all' ? 'bg-amber-500 text-gray-950' : 'bg-gray-800 text-gray-400 hover:text-gray-200'
          }`}
        >
          Todos
        </button>
        {GROUPS.map((g) => (
          <button
            key={g}
            onClick={() => setGroup(g)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              group === g ? 'bg-amber-500 text-gray-950' : 'bg-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            Grupo {g}
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-600">{countries.length} seleção(ões)</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {countries.map((c) => (
          <CountryCard key={c.code} country={c} />
        ))}
      </div>
    </div>
  )
}
