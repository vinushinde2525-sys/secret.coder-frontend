import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { useAppStore } from '../store/useAppStore'
import { LEADERBOARD_MOCK } from '../data/courses'
import PageHeader from '../components/common/PageHeader'
import { getPointsTier } from '../utils/helpers'
import { Trophy, Zap, BookOpen, Flame } from 'lucide-react'

const LeaderboardScene = lazy(() => import('../components/three/LeaderboardScene'))

export default function Leaderboard() {
  const { user, points, enrolled, badges } = useAppStore()
  const tier = getPointsTier(points)

  const myEntry = { id: 0, name: `${user.name} (You)`, avatar: user.avatar, points, courses: enrolled.length, badges: badges.length, streak: 1, isMe: true }
  const board = [...LEADERBOARD_MOCK, myEntry].sort((a, b) => b.points - a.points).map((e, i) => ({ ...e, rank: i + 1 }))

  const rankIcon = (rank) => rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`

  return (
    <>
      <PageHeader
        title="Leaderboard"
        subtitle="Earn points by completing lessons, quizzes and courses."
        breadcrumbs={[{ label: 'Leaderboard' }]}
        dark
        video="amber"
        scene={<LeaderboardScene />}
      />

      <div className="page-container py-8 pb-16">
        {/* Podium */}
        <div className="flex items-end justify-center gap-3 mb-10">
          {[2, 1, 3].map(rank => {
            const entry = board.find(e => e.rank === rank)
            if (!entry) return null
            const heights = { 1: 'h-28', 2: 'h-20', 3: 'h-16' }
            const colors  = { 1: 'bg-amber-400', 2: 'bg-slate-400', 3: 'bg-orange-400' }
            return (
              <motion.div
                key={rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: rank * 0.1 }}
                className="flex flex-col items-center gap-2 w-28"
              >
                <div className="text-3xl animate-float">{entry.avatar}</div>
                <div className={`w-full ${heights[rank]} ${colors[rank]} rounded-t-2xl flex flex-col items-center justify-center gap-0.5 px-2`}>
                  <div className="text-white font-bold text-xs text-center truncate w-full text-center">{entry.name.replace(' (You)', '')}</div>
                  <div className="text-white/80 text-[11px]">{entry.points.toLocaleString()} pts</div>
                  <div className="text-lg">{rankIcon(rank)}</div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Table */}
        <div className="card overflow-hidden mb-8">
          <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Rankings</h2>
            <span className="text-xs text-slate-400">{board.length} learners</span>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-800/60">
            {board.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.5) }}
                className={`grid grid-cols-[36px_1fr_auto] md:grid-cols-[36px_1fr_90px_80px_70px_70px] gap-2 items-center px-5 py-3 transition-colors ${
                  entry.isMe
                    ? 'bg-indigo-50 dark:bg-indigo-900/15 border-l-2 border-indigo-500'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="text-center text-sm font-bold text-slate-400">
                  {entry.rank <= 3 ? rankIcon(entry.rank) : `#${entry.rank}`}
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-base flex-shrink-0">
                    {entry.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className={`font-semibold text-[13px] truncate ${entry.isMe ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-100'}`}>
                      {entry.name}
                    </div>
                    <div className="text-[11px] text-slate-400">{getPointsTier(entry.points).icon} {getPointsTier(entry.points).tier}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[12px] font-semibold text-amber-500">
                  <Zap size={11} className="fill-current" /> {entry.points.toLocaleString()}
                </div>
                <div className="hidden md:flex items-center justify-center gap-1 text-[12px] text-slate-400">
                  <BookOpen size={11} /> {entry.courses}
                </div>
                <div className="hidden md:flex items-center justify-center gap-1 text-[12px] text-slate-400">
                  <Trophy size={11} /> {entry.badges}
                </div>
                <div className="hidden md:flex items-center justify-center gap-1 text-[12px] text-orange-500">
                  <Flame size={11} /> {entry.streak}d
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How to earn */}
        <div className="card p-5">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">How to earn points</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: '📚', action: 'Complete a lesson', pts: '+15 pts' },
              { icon: '✅', action: 'Finish a course', pts: '+100–250 pts' },
              { icon: '🧠', action: 'Score 80%+ on quiz', pts: '+50 pts' },
              { icon: '💯', action: 'Perfect quiz score', pts: '+50 + badge' },
            ].map(({ icon, action, pts }) => (
              <div key={action} className="card-flat p-3 text-center">
                <div className="text-2xl mb-2">{icon}</div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{action}</div>
                <div className="text-xs font-bold text-indigo-500 mt-1">{pts}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
