export default function ProgressBar({ value = 0, size = 'sm', showLabel = false, color = 'indigo', className = '' }) {
  const heights = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5', lg: 'h-3' }
  const colors  = {
    indigo:  'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber:   'bg-amber-500',
    violet:  'bg-violet-500',
    sky:     'bg-sky-500',
  }
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`flex-1 ${heights[size]} bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden`}>
        <div
          className={`h-full ${colors[color] || colors.indigo} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 w-8 text-right flex-shrink-0">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  )
}
