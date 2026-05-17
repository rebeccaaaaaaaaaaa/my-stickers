import { useState } from 'react'
import { Upload, Check, AlertCircle, RefreshCw } from 'lucide-react'
import { useCollectionStore } from '@/store/collectionStore'
import { motion, AnimatePresence } from 'framer-motion'

type Mode = 'have' | 'missing' | 'duplicate'

const MODE_INFO = {
  have:      { label: 'Tenho',    color: 'bg-brasil-green/20 text-brasil-green border-brasil-green/30' },
  missing:   { label: 'Faltando', color: 'bg-gray-700/50 text-gray-400 border-gray-600/30' },
  duplicate: { label: 'Repetida', color: 'bg-brasil-yellow/20 text-brasil-yellow border-brasil-yellow/30' },
}

export function Import() {
  const { bulkImport, resetAll, stickers } = useCollectionStore()
  const [text, setText] = useState('')
  const [mode, setMode] = useState<Mode>('have')
  const [result, setResult] = useState<{ found: number; notFound: string[] } | null>(null)

  const parse = () => {
    const tokens = text
      .toUpperCase()
      .split(/[\s,;\n]+/)
      .map((t) => t.trim())
      .filter(Boolean)

    const found: string[] = []
    const notFound: string[] = []

    for (const tok of tokens) {
      if (stickers[tok]) found.push(tok)
      else notFound.push(tok)
    }

    bulkImport(found, mode)
    setResult({ found: found.length, notFound })
    setText('')
  }

  const reset = () => {
    if (confirm('Tem certeza? Isso apagará todos os dados da coleção.')) {
      resetAll()
      setResult(null)
    }
  }

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl">
      <h1 className="text-xl font-black text-white">Importar Lista</h1>

      <div className="card p-4 space-y-4">
        <div>
          <p className="text-sm text-gray-400 mb-2">Marcar figurinhas como:</p>
          <div className="flex gap-2">
            {(Object.keys(MODE_INFO) as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  mode === m ? MODE_INFO[m].color : 'bg-gray-800 text-gray-500 border-gray-700'
                }`}
              >
                {MODE_INFO[m].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2">
            Cole sua lista abaixo. Aceita qualquer separador (vírgula, espaço, quebra de linha).
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Exemplo:&#10;BRA1, BRA2, BRA3&#10;ARG5 ARG10&#10;FWC1&#10;FWC5"
            rows={8}
            className="input-field resize-none font-mono text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={parse}
            disabled={!text.trim()}
            className="btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Upload className="w-4 h-4" />
            Importar
          </button>
          <button
            onClick={() => { setText(''); setResult(null) }}
            className="btn-secondary text-sm"
          >
            Limpar
          </button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`card p-4 space-y-2 border ${
              result.notFound.length === 0 ? 'border-brasil-green/30' : 'border-brasil-yellow/30'
            }`}
          >
            <div className="flex items-center gap-2">
              {result.notFound.length === 0
                ? <Check className="w-4 h-4 text-brasil-green" />
                : <AlertCircle className="w-4 h-4 text-brasil-yellow" />
              }
              <p className="text-sm font-semibold text-white">
                {result.found} figurinha(s) importada(s)
              </p>
            </div>
            {result.notFound.length > 0 && (
              <div>
                <p className="text-xs text-brasil-yellow mb-1">Não reconhecidas ({result.notFound.length}):</p>
                <p className="text-xs font-mono text-gray-500">{result.notFound.join(', ')}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Danger zone */}
      <div className="card p-4 border-red-900/30 space-y-2">
        <p className="text-xs font-bold text-red-400">Zona de Perigo</p>
        <button
          onClick={reset}
          className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Resetar toda a coleção
        </button>
      </div>
    </div>
  )
}
