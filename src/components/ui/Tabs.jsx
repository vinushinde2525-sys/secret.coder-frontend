import { motion } from 'framer-motion'

// Shared-layout animated tab bar — sliding indicator
export default function Tabs({ tabs, active, onChange, layoutId = 'tabIndicator', className = '' }) {
  return (
    <div className={`flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto no-scrollbar ${className}`}>
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`relative px-5 py-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
            active === tab ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          {tab}
          {active === tab && (
            <motion.div layoutId={layoutId} className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
          )}
        </button>
      ))}
    </div>
  )
}
