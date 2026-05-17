import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell, PieChart, Pie } from 'recharts'
import { useCollectionStore } from '@/store/collectionStore'

const COLORS = ['#FFDF00', '#009C3B', '#3B82F6', '#8B5CF6', '#EC4899', '#EF4444', '#06B6D4', '#84CC16']

export function Stats() {
  const { getStats } = useCollectionStore()
  const stats = getStats()

  const countryData = useMemo(() =>
    Object.values(stats.byCountry)
      .filter((c) => c.have > 0)
      .sort((a, b) => b.have / b.total - a.have / a.total)
      .slice(0, 15)
      .map((c) => ({
        name: c.code,
        have: c.have,
        missing: c.missing,
        pct: Math.round((c.have / c.total) * 100),
      })),
    [stats]
  )

  const groupData = useMemo(() =>
    Object.entries(stats.byGroup)
      .filter(([g]) => g !== 'Special')
      .map(([group, { total, have }]) => ({
        name: `G${group}`,
        have,
        missing: total - have,
        pct: Math.round((have / total) * 100),
      })),
    [stats]
  )

  const pieData = [
    { name: 'Possuo', value: stats.have, color: '#009C3B' },
    { name: 'Faltando', value: stats.missing, color: '#374151' },
    { name: 'Repetidas', value: stats.duplicates, color: '#FFDF00' },
  ].filter((d) => d.value > 0)

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-xl font-black text-white">Estatísticas</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Progresso', value: `${stats.completionPct}%`, color: 'text-brasil-yellow' },
          { label: 'Possuo', value: stats.have, color: 'text-brasil-green' },
          { label: 'Faltando', value: stats.missing, color: 'text-red-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-3 text-center">
            <p className="text-xs text-gray-500">{label}</p>
            <p className={`text-2xl font-black ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Pie */}
      <div className="card p-4">
        <h2 className="text-sm font-bold text-gray-300 mb-4">Distribuição</h2>
        <div className="flex items-center gap-4">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                labelStyle={{ color: '#9CA3AF' }}
                itemStyle={{ color: '#F9FAFB' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                <span className="text-gray-400">{d.name}</span>
                <span className="font-bold text-white ml-auto">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* By group */}
      <div className="card p-4">
        <h2 className="text-sm font-bold text-gray-300 mb-4">Por Grupo</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={groupData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 11 }} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <Bar dataKey="have" fill="#009C3B" radius={[4, 4, 0, 0]} name="Possuo" />
            <Bar dataKey="missing" fill="#374151" radius={[4, 4, 0, 0]} name="Faltando" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top countries */}
      {countryData.length > 0 && (
        <div className="card p-4">
          <h2 className="text-sm font-bold text-gray-300 mb-4">Top seleções (mais completas)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={countryData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 10 }} domain={[0, 20]} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#9CA3AF', fontSize: 11 }} width={35} />
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Bar dataKey="have" name="Possuo" radius={[0, 4, 4, 0]}>
                {countryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
