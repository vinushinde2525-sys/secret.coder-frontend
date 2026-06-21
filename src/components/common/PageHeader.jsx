import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import VideoBackground from '../ui/VideoBackground'

export default function PageHeader({ title, subtitle, breadcrumbs = [], action, scene = null, video = null, dark = false }) {
  return (
    <div className={`relative overflow-hidden border-b ${dark ? 'bg-slate-950 border-slate-900' : 'bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800'}`}>
      {video && <VideoBackground tint={video} />}
      {scene && (
        <div className={`absolute inset-0 z-0 pointer-events-none ${video ? 'opacity-50' : 'opacity-90'}`}>
          <Suspense fallback={null}>{scene}</Suspense>
        </div>
      )}
      {scene && <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-slate-950/40 pointer-events-none" />}
      <div className={`page-container relative z-10 ${scene || video ? 'py-14 md:py-20' : 'py-8 md:py-10'}`}>
        {breadcrumbs.length > 0 && (
          <nav className={`flex items-center gap-1 mb-3 text-xs ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
            <Link to="/" className={dark ? 'hover:text-slate-300 transition-colors' : 'hover:text-slate-600 dark:hover:text-slate-300 transition-colors'}>Home</Link>
            {breadcrumbs.map(({ label, to }) => (
              <span key={label} className="flex items-center gap-1">
                <ChevronRight size={12} className={dark ? 'text-slate-700' : 'text-slate-300 dark:text-slate-600'} />
                {to ? (
                  <Link to={to} className={dark ? 'hover:text-slate-300 transition-colors' : 'hover:text-slate-600 dark:hover:text-slate-300 transition-colors'}>{label}</Link>
                ) : (
                  <span className={dark ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}>{label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="flex items-start justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h1 className={`text-2xl md:text-3xl font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{title}</h1>
            {subtitle && <p className={`mt-1.5 text-sm max-w-xl ${dark ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>{subtitle}</p>}
          </motion.div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      </div>
    </div>
  )
}
