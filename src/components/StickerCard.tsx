import { motion, AnimatePresence } from 'framer-motion'
import type { Sticker, StickerStatus } from '@/types'
import { useCollectionStore } from '@/store/collectionStore'
import { Plus, Minus } from 'lucide-react'

const STATUS_STYLES: Record<StickerStatus, string> = {
  have:      'ring-1 ring-brasil-green/50 bg-brasil-green/10',
  missing:   'ring-1 ring-gray-700/50 bg-gray-900',
  duplicate: 'ring-1 ring-brasil-yellow/50 bg-brasil-yellow/10',
}

const STATUS_LABEL: Record<StickerStatus, string> = {
  have:      'Tenho',
  missing:   'Faltando',
  duplicate: 'Repetida',
}

const STATUS_DOT: Record<StickerStatus, string> = {
  have:      'bg-brasil-green',
  missing:   'bg-gray-600',
  duplicate: 'bg-brasil-yellow',
}

interface Props {
  sticker: Sticker
  compact?: boolean
}

export function StickerCard({ sticker, compact = false }: Props) {
  const { setStatus } = useCollectionStore()

  const cycle = () => {
    if (sticker.status === 'missing') setStatus(sticker.id, 'have')
    else if (sticker.status === 'have') setStatus(sticker.id, 'duplicate', 1)
    else setStatus(sticker.id, 'missing')
  }

  const addDupe = (e: React.MouseEvent) => {
    e.stopPropagation()
    setStatus(sticker.id, 'duplicate', sticker.duplicateCount + 1)
  }

  const removeDupe = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (sticker.duplicateCount <= 1) setStatus(sticker.id, 'have')
    else setStatus(sticker.id, 'duplicate', sticker.duplicateCount - 1)
  }

  if (compact) {
    return (
      <motion.button
        whileTap={{ scale: 0.93 }}
        onClick={cycle}
        className={`relative rounded-lg px-2 py-1.5 text-xs font-bold font-mono transition-all duration-150 cursor-pointer select-none ${STATUS_STYLES[sticker.status]}`}
        title={`${sticker.id} - ${STATUS_LABEL[sticker.status]}`}
      >
        <span className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${STATUS_DOT[sticker.status]}`} />
        <span className="text-gray-200">{sticker.id}</span>
        {sticker.status === 'duplicate' && (
          <span className="ml-1 text-brasil-yellow">x{sticker.duplicateCount}</span>
        )}
      </motion.button>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`rounded-xl p-3 cursor-pointer select-none transition-all duration-150 ${STATUS_STYLES[sticker.status]}`}
      onClick={cycle}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono font-bold text-sm text-white">{sticker.id}</p>
          <p className="text-xs text-gray-500 mt-0.5">{sticker.country}</p>
        </div>
        <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${
          sticker.status === 'have' ? 'badge-have' :
          sticker.status === 'duplicate' ? 'badge-duplicate' : 'badge-missing'
        }`}>
          {STATUS_LABEL[sticker.status]}
        </span>
      </div>
      <AnimatePresence>
        {sticker.status === 'duplicate' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={removeDupe} className="p-1 rounded bg-gray-800 hover:bg-gray-700 transition-colors">
              <Minus className="w-3 h-3 text-gray-400" />
            </button>
            <span className="text-xs font-bold text-brasil-yellow min-w-[1.5rem] text-center">
              x{sticker.duplicateCount}
            </span>
            <button onClick={addDupe} className="p-1 rounded bg-gray-800 hover:bg-gray-700 transition-colors">
              <Plus className="w-3 h-3 text-gray-400" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
