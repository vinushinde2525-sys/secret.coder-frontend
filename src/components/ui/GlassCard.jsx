import { motion } from 'framer-motion'

// Premium glass card with layered shadow, glow ring on hover, and gentle lift
export default function GlassCard({ children, className = '', glow = 'indigo', hover = true, ...props }) {
  const glowColors = {
    indigo: 'group-hover:shadow-[0_0_0_1px_rgba(99,102,241,0.25),0_20px_40px_-12px_rgba(99,102,241,0.25)]',
    pink:   'group-hover:shadow-[0_0_0_1px_rgba(236,72,153,0.25),0_20px_40px_-12px_rgba(236,72,153,0.25)]',
    amber:  'group-hover:shadow-[0_0_0_1px_rgba(245,158,11,0.25),0_20px_40px_-12px_rgba(245,158,11,0.25)]',
  }
  return (
    <motion.div
      whileHover={hover ? { y: -3 } : {}}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`group relative rounded-2xl border border-white/10 dark:border-white/5 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] transition-shadow duration-300 ${glowColors[glow] || glowColors.indigo} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
