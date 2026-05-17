import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Globe, ArrowLeftRight, BarChart3, Trophy, Star, AlertCircle, Repeat2 } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { CountryCard } from '@/components/CountryCard'

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 flex flex-col gap-1"
    >
      <p className="text-xs text-gray-500 font-medium">{label}</p>
      <p className={`text-3xl font-black tabular-nums ${color}`}>{value}</p>
      {sub && <p className="text-xs text-gray-600">{sub}</p>}
    </motion.div>
  )
}

export function Dashboard() {
  const { getStats } = useCollectionStore()
  const stats = getStats()
  const navigate = useNavigate()

  const topCountries = Object.values(stats.byCountry)
    .filter((c) => c.have > 0)
    .sort((a, b) => b.have / b.total - a.have / a.total)
    .slice(0, 8)

  const quickActions = [
    { icon: BookOpen,       label: 'Álbum Completo', to: '/album',     color: 'bg-brasil-blue/20 text-blue-300 border-brasil-blue/30' },
    { icon: Globe,          label: 'Por Seleção',    to: '/countries', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    { icon: ArrowLeftRight, label: 'Trocas',         to: '/trades',    color: 'bg-brasil-yellow/10 text-brasil-yellow border-brasil-yellow/20' },
    { icon: BarChart3,      label: 'Estatísticas',   to: '/stats',     color: 'bg-brasil-green/10 text-brasil-green border-brasil-green/20' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-brasil-yellow/10 rounded-xl">
          <Trophy className="w-6 h-6 text-brasil-yellow" />
        </div>
        <div>
          <h1 className="text-xl font-black text-white">Copa do Mundo 2026</h1>
          <p className="text-xs text-gray-500">Álbum Panini Official</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="card p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-300">Progresso Geral</span>
          <span className="text-2xl font-black text-brasil-yellow">{stats.completionPct}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brasil-green to-brasil-yellow rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${stats.completionPct}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-2">{stats.have} de {stats.total} figurinhas</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Total" value={stats.total} color="text-gray-100" />
        <StatCard label="Possuo" value={stats.have} sub={`${stats.completionPct}%`} color="text-brasil-green" />
        <StatCard label="Faltando" value={stats.missing} color="text-red-400" />
        <StatCard label="Repetidas" value={stats.duplicates} color="text-brasil-yellow" />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickActions.map(({ icon: Icon, label, to, color }) => (
          <motion.button
            key={to}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(to)}
            className={`card p-4 flex flex-col items-start gap-2 border cursor-pointer text-left ${color}`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-sm font-semibold">{label}</span>
          </motion.button>
        ))}
      </div>

      {/* Top countries */}
      {topCountries.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-4 h-4 text-brasil-yellow" />
            <h2 className="text-sm font-bold text-gray-300">Seleções mais completas</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {topCountries.map((c) => (
              <CountryCard key={c.code} country={c} />
            ))}
          </div>
        </div>
      )}

      {/* Specials status */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-blue-400" />
          <h2 className="text-sm font-bold text-gray-300">Grupos no álbum</h2>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {Object.entries(stats.byGroup)
            .filter(([g]) => g !== 'Special')
            .map(([group, { total, have }]) => {
              const pct = Math.round((have / total) * 100)
              return (
                <div key={group} className="card p-2 text-center">
                  <p className="font-bold text-sm text-brasil-yellow">G{group}</p>
                  <p className="text-xs text-gray-500">{have}/{total}</p>
                  <div className="mt-1 h-1 bg-gray-800 rounded-full">
                    <div className="h-full bg-brasil-green rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}
