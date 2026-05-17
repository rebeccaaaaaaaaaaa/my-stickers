import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { StickerCard } from '@/components/StickerCard'
import { COUNTRIES } from '@/data/album'
import { motion } from 'framer-motion'

export function CountryDetail() {
  const { code } = useParams<{ code: string }>()
  const navigate = useNavigate()
  const { getByCountry, getStats } = useCollectionStore()

  if (!code || !COUNTRIES[code]) {
    return <p className="text-gray-500">Seleção não encontrada.</p>
  }

  const def = COUNTRIES[code]
  const stickers = getByCountry(code)
  const stats = getStats()
  const countryStats = stats.byCountry[code]
  const pct = countryStats ? Math.round((countryStats.have / countryStats.total) * 100) : 0

  return (
    <div className="space-y-4 animate-fade-in">
      <button
        onClick={() => navigate('/countries')}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="card p-4 flex items-center gap-4">
        <img
          src={`https://flagcdn.com/w80/${def.flagCode}.png`}
          alt={def.name}
          className="w-16 h-10 object-cover rounded"
        />
        <div className="flex-1">
          <p className="text-xs font-bold text-brasil-yellow">{code}</p>
          <h1 className="text-xl font-black text-white">{def.name}</h1>
          <p className="text-xs text-gray-500">Grupo {def.group}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-brasil-green">{pct}%</p>
          <p className="text-xs text-gray-500">{countryStats?.have}/{countryStats?.total}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-brasil-green to-brasil-yellow rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>

      {/* Stickers grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {stickers.map((s) => (
          <StickerCard key={s.id} sticker={s} />
        ))}
      </div>
    </div>
  )
}
