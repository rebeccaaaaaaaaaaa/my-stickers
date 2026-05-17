import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, BookOpen, Globe, ArrowLeftRight, BarChart3, Upload, Sun, Moon, Trophy } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { motion } from 'framer-motion'

const NAV = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/album',     icon: BookOpen,         label: 'Álbum' },
  { to: '/countries', icon: Globe,            label: 'Seleções' },
  { to: '/trades',    icon: ArrowLeftRight,   label: 'Trocas' },
  { to: '/import',    icon: Upload,           label: 'Importar' },
  { to: '/stats',     icon: BarChart3,        label: 'Estatísticas' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const { darkMode, toggleDarkMode, getStats } = useCollectionStore()
  const stats = getStats()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Top navbar */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <Trophy className="w-5 h-5 text-brasil-yellow" />
            <span className="font-bold text-sm tracking-wide text-white hidden sm:block">
              PANINI WC26
            </span>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {NAV.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-brasil-yellow/20 text-brasil-yellow'
                      : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden md:block">{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Progress + theme */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brasil-green to-brasil-yellow rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.completionPct}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <span className="text-xs text-brasil-yellow font-semibold tabular-nums">
                {stats.completionPct}%
              </span>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-100 hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-4 text-center text-xs text-gray-600">
        Desenvolvido por:  Rebecca Ignácio · {stats.have}/{stats.total} figurinhas
      </footer>
    </div>
  )
}
