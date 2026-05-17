import { useMemo, useState } from 'react'
import { Copy, Share2, Check } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { motion } from 'framer-motion'

export function Trades() {
  const { stickers } = useCollectionStore()
  const [copied, setCopied] = useState<'have' | 'missing' | 'both' | null>(null)

  const { duplicates, missing } = useMemo(() => {
    const all = Object.values(stickers)
    const duplicates = all.filter((s) => s.status === 'duplicate')
    const missing = all.filter((s) => s.status === 'missing')
    return { duplicates, missing }
  }, [stickers])

  const formatList = (items: typeof duplicates, type: 'have' | 'missing') => {
    if (type === 'have') {
      return items
        .map((s) => s.duplicateCount > 1 ? `${s.id} (x${s.duplicateCount})` : s.id)
        .join(', ')
    }
    return items.map((s) => s.id).join(', ')
  }

  const fullText = `Tenho para troca:\n${formatList(duplicates, 'have')}\n\nPreciso:\n${formatList(missing, 'missing')}`

  const copy = async (type: 'have' | 'missing' | 'both') => {
    const text = type === 'both' ? fullText
      : type === 'have' ? `Tenho para troca:\n${formatList(duplicates, 'have')}`
      : `Preciso:\n${formatList(missing, 'missing')}`
    await navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const share = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'Figurinhas WC 2026', text: fullText })
    } else {
      copy('both')
    }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-black text-white">Trocas</h1>
        <div className="flex gap-2">
          <button onClick={() => copy('both')} className="btn-secondary flex items-center gap-1.5 text-sm">
            {copied === 'both' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            Copiar tudo
          </button>
          <button onClick={share} className="btn-primary flex items-center gap-1.5 text-sm">
            <Share2 className="w-4 h-4" />
            Compartilhar
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Duplicates */}
        <div className="card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-amber-400">Tenho para troca</h2>
              <p className="text-xs text-gray-500">{duplicates.length} tipo(s)</p>
            </div>
            <button onClick={() => copy('have')} className="btn-secondary text-xs flex items-center gap-1">
              {copied === 'have' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              Copiar
            </button>
          </div>
          {duplicates.length === 0 ? (
            <p className="text-sm text-gray-600 py-4 text-center">Nenhuma repetida ainda</p>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-64 overflow-y-auto pr-1">
              {duplicates.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="badge-duplicate px-2 py-1 rounded-md text-xs font-mono font-bold"
                >
                  {s.id}{s.duplicateCount > 1 ? ` x${s.duplicateCount}` : ''}
                </motion.span>
              ))}
            </div>
          )}
        </div>

        {/* Missing */}
        <div className="card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-red-400">Preciso</h2>
              <p className="text-xs text-gray-500">{missing.length} figurinha(s)</p>
            </div>
            <button onClick={() => copy('missing')} className="btn-secondary text-xs flex items-center gap-1">
              {copied === 'missing' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              Copiar
            </button>
          </div>
          {missing.length === 0 ? (
            <p className="text-sm text-gray-600 py-4 text-center">Álbum completo!</p>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-64 overflow-y-auto pr-1">
              {missing.map((s) => (
                <span
                  key={s.id}
                  className="badge-missing px-2 py-1 rounded-md text-xs font-mono"
                >
                  {s.id}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Preview text */}
      <div className="card p-4 space-y-2">
        <p className="text-xs font-bold text-gray-500">Preview da mensagem</p>
        <pre className="text-xs text-gray-400 whitespace-pre-wrap font-mono bg-gray-800/50 rounded-lg p-3 max-h-40 overflow-y-auto">
          {fullText}
        </pre>
      </div>
    </div>
  )
}
