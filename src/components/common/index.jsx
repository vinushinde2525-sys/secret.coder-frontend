import { useScrollTop } from '../../hooks'
import { ArrowUp, AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// ── BackToTop ─────────────────────────────────────────────────────────────────
export function BackToTop() {
  const show = useScrollTop()
  if (!show) return null
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 w-9 h-9 rounded-xl bg-indigo-600 text-white shadow-glow flex items-center justify-center hover:bg-indigo-700 hover:scale-105 transition-all"
      aria-label="Back to top"
    >
      <ArrowUp size={16} />
    </motion.button>
  )
}

// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 'md', className = '' }) {
  const s = { sm: 'w-4 h-4 border-[1.5px]', md: 'w-6 h-6 border-2', lg: 'w-10 h-10 border-2' }
  return (
    <div className={`${s[size]} rounded-full border-indigo-500 border-t-transparent animate-spin ${className}`} />
  )
}

// ── PageLoader ────────────────────────────────────────────────────────────────
export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    </div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────
export function Section({ label, title, subtitle, children, className = '', center = false }) {
  return (
    <section className={`py-16 md:py-20 ${className}`}>
      <div className="page-container">
        {(label || title || subtitle) && (
          <div className={`mb-10 md:mb-12 ${center ? 'text-center' : ''}`}>
            {label && <p className="section-label">{label}</p>}
            {title && <h2 className="section-title mb-3">{title}</h2>}
            {subtitle && <p className="section-subtitle max-w-2xl">{center ? 'mx-auto ' : ''}{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

// ── EmptyState ────────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="text-4xl mb-4">{icon}</div>}
      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200 mb-1">{title}</h3>
      {description && <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

// ── Alert ─────────────────────────────────────────────────────────────────────
const ALERT_STYLES = {
  info:    { bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800', icon: <Info size={15} className="text-blue-500" />, text: 'text-blue-700 dark:text-blue-300' },
  success: { bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800', icon: <CheckCircle2 size={15} className="text-emerald-500" />, text: 'text-emerald-700 dark:text-emerald-300' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800', icon: <AlertCircle size={15} className="text-amber-500" />, text: 'text-amber-700 dark:text-amber-300' },
  error:   { bg: 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800', icon: <XCircle size={15} className="text-red-500" />, text: 'text-red-700 dark:text-red-300' },
}

export function Alert({ type = 'info', title, children }) {
  const s = ALERT_STYLES[type]
  return (
    <div className={`flex gap-3 p-3.5 rounded-xl border ${s.bg}`}>
      <div className="flex-shrink-0 mt-0.5">{s.icon}</div>
      <div>
        {title && <p className={`text-sm font-semibold mb-0.5 ${s.text}`}>{title}</p>}
        <p className={`text-sm ${s.text} opacity-90`}>{children}</p>
      </div>
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, size = 'md' }) {
  const widths = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl' }
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative w-full ${widths[size]} bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden`}
          >
            {title && (
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-slate-900 dark:text-white text-[15px]">{title}</h3>
                <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  <XCircle size={16} />
                </button>
              </div>
            )}
            <div className="p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────────────
export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />
}

export function CardSkeleton() {
  return (
    <div className="card p-4 space-y-3">
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  )
}
