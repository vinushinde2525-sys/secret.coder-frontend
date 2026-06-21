import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Pagination({ page, totalPages, onChange, className = '' }) {
  if (totalPages <= 1) return null

  const pages = []
  const windowSize = 1
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - windowSize && i <= page + windowSize)) pages.push(i)
    else if (pages[pages.length - 1] !== '…') pages.push('…')
  }

  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`}>
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
      >
        <ChevronLeft size={15} />
      </button>

      {pages.map((p, i) => p === '…' ? (
        <span key={`e${i}`} className="w-8 h-8 flex items-center justify-center text-slate-300 text-xs">…</span>
      ) : (
        <button
          key={p}
          onClick={() => onChange(p)}
          className="relative w-8 h-8 rounded-lg flex items-center justify-center text-[13px] font-medium transition-colors"
        >
          {page === p && (
            <motion.div layoutId="paginationActive" className="absolute inset-0 bg-indigo-600 rounded-lg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
          )}
          <span className={`relative z-10 ${page === p ? 'text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{p}</span>
        </button>
      ))}

      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
      >
        <ChevronRight size={15} />
      </button>
    </div>
  )
}
