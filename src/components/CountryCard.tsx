import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import type { CountryInfo } from '@/types'

interface Props {
  country: CountryInfo
}

export function CountryCard({ country }: Props) {
  const navigate = useNavigate()
  const pct = country.total > 0 ? Math.round((country.have / country.total) * 100) : 0

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/countries/${country.code}`)}
      className="card card-hover cursor-pointer p-3 flex flex-col gap-2"
    >
      <div className="flex items-center gap-2">
        <img
          src={`https://flagcdn.com/w40/${country.flagCode}.png`}
          alt={country.name}
          className="w-8 h-5 object-cover rounded-sm"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <div className="min-w-0">
          <p className="font-bold text-xs text-white leading-tight truncate">{country.code}</p>
          <p className="text-gray-500 text-[10px] leading-tight truncate">{country.name}</p>
        </div>
        <span className="ml-auto text-xs font-semibold tabular-nums text-gray-400">
          {country.have}/{country.total}
        </span>
      </div>
      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            pct === 100 ? 'bg-brasil-green' :
            pct >= 50  ? 'bg-brasil-yellow' : 'bg-gray-600'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
      </div>
    </motion.div>
  )
}
