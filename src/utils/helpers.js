// ── Formatters ────────────────────────────────────────────────────────────────

export const formatNumber = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000)    return (n / 1000).toFixed(0)    + 'K'
  return n.toString()
}

export const formatDuration = (hrs) => {
  const h = Math.floor(parseFloat(hrs))
  const m = Math.round((parseFloat(hrs) - h) * 60)
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

export const formatPrice = (price) => {
  if (price === 0) return 'Free'
  return `₹${price}`
}

export const formatLearners = (n) => {
  if (n >= 100000) return `${(n / 100000).toFixed(1)}L+`
  if (n >= 1000)   return `${(n / 1000).toFixed(0)}K+`
  return `${n}+`
}

export const formatDate = (iso) => {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export const formatRelativeTime = (iso) => {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7)   return `${days} days ago`
  if (days < 30)  return `${Math.floor(days / 7)} weeks ago`
  return formatDate(iso)
}

// ── Stars ─────────────────────────────────────────────────────────────────────
export const getStars = (rating) => {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.4 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
}

// ── Level color ───────────────────────────────────────────────────────────────
export const levelColor = (level) => ({
  Beginner:     'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
  Intermediate: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
  Advanced:     'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
}[level] || 'text-slate-600 bg-slate-100')

// ── Points tier ───────────────────────────────────────────────────────────────
export const getPointsTier = (pts) => {
  if (pts >= 2000) return { tier: 'Diamond', icon: '💎', color: 'text-cyan-500' }
  if (pts >= 1000) return { tier: 'Gold',    icon: '🥇', color: 'text-amber-500' }
  if (pts >= 500)  return { tier: 'Silver',  icon: '🥈', color: 'text-slate-400' }
  if (pts >= 100)  return { tier: 'Bronze',  icon: '🥉', color: 'text-orange-600' }
  return { tier: 'Starter', icon: '🌱', color: 'text-emerald-500' }
}

// ── Random gradient by id ─────────────────────────────────────────────────────
export const getCourseGradient = (id) => {
  const gradients = [
    'from-sky-400 to-blue-600',
    'from-violet-400 to-purple-600',
    'from-emerald-400 to-teal-600',
    'from-orange-400 to-red-500',
    'from-pink-400 to-rose-600',
    'from-amber-400 to-orange-500',
    'from-cyan-400 to-sky-600',
    'from-indigo-400 to-violet-600',
    'from-teal-400 to-emerald-600',
    'from-fuchsia-400 to-pink-600',
    'from-lime-400 to-green-600',
    'from-red-400 to-pink-600',
  ]
  return gradients[(id - 1) % gradients.length]
}

// ── Truncate ──────────────────────────────────────────────────────────────────
export const truncate = (str, len = 60) =>
  str.length > len ? str.slice(0, len) + '...' : str

// ── clsx helper ───────────────────────────────────────────────────────────────
export const cx = (...classes) => classes.filter(Boolean).join(' ')
