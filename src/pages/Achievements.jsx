import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, CheckCircle2, Zap } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { ACHIEVEMENTS } from '../data/courses'
import PageHeader from '../components/common/PageHeader'

const AchievementsScene = lazy(() => import('../components/three/AchievementsScene'))

export default function Achievements() {
  const { badges, points } = useAppStore()
  const list = ACHIEVEMENTS.map(a => ({ ...a, earned: badges.includes(a.id) }))
  const earnedCount = list.filter(a => a.earned).length
  const totalPoints = list.filter(a => a.earned).reduce((sum, a) => sum + a.points, 0)

  return (
    <>
      <PageHeader
        title="Achievements"
        subtitle={`${earnedCount} of ${list.length} unlocked — ${totalPoints} bonus points earned`}
        breadcrumbs={[{ label: 'Achievements' }]}
        dark
        scene={<Suspense fallback={null}><AchievementsScene /></Suspense>}
      />

      <div className="page-container py-10 pb-16">
        {/* Summary strip */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-xl">
          {[
            { label: 'Unlocked', val: earnedCount, color: 'text-pink-500' },
            { label: 'Locked', val: list.length - earnedCount, color: 'text-slate-400' },
            { label: 'Bonus XP', val: totalPoints, color: 'text-amber-500' },
          ].map(({ label, val, color }) => (
            <div key={label} className="card p-4 text-center">
              <div className={`text-2xl font-bold ${color}`}>{val}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative max-w-2xl">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-pink-200 via-violet-200 to-slate-100 dark:from-pink-900/50 dark:via-violet-900/50 dark:to-slate-800" />

          <div className="space-y-5">
            {list.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                className="relative flex gap-5"
              >
                {/* Node */}
                <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg ${
                  a.earned
                    ? 'bg-gradient-to-br from-pink-400 to-violet-500 shadow-lg shadow-pink-500/30'
                    : 'bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700'
                }`}>
                  {a.earned ? a.icon : <Lock size={14} className="text-slate-400" />}
                </div>

                {/* Card */}
                <div className={`flex-1 card p-4 flex items-center justify-between gap-4 transition-all ${
                  a.earned ? 'border-pink-100 dark:border-pink-900/30' : 'opacity-60'
                }`}>
                  <div>
                    <h3 className="font-semibold text-[14px] text-slate-900 dark:text-white">{a.title}</h3>
                    <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">{a.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {a.earned ? (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={12} /> +{a.points}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                        <Zap size={11} /> {a.points} pts
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-2xl">
          <div className="card-flat p-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100">Want more badges?</h3>
              <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">Complete more lessons and quizzes to unlock the rest.</p>
            </div>
            <Link to="/courses" className="btn btn-primary btn-sm flex-shrink-0">Browse Courses</Link>
          </div>
        </div>
      </div>
    </>
  )
}
