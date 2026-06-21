import { BookOpen, Trophy, Zap, Target, TrendingUp, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'
import { getPointsTier } from '../../utils/helpers'
import { COURSES } from '../../data/courses'

export default function DashboardStats() {
  const { enrolled, progress, points, badges, quizScores } = useAppStore()
  const tier = getPointsTier(points)

  const completedCourses = enrolled.filter(id => {
    const course = COURSES.find(c => c.id === id)
    if (!course) return false
    return (progress[id]?.completed?.length || 0) >= course.lessons_data.length
  })

  const totalLessons = Object.values(progress).reduce((acc, p) => acc + (p.completed?.length || 0), 0)
  const avgQuiz = Object.values(quizScores).length
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b, 0) / Object.values(quizScores).length)
    : 0

  const stats = [
    { icon: <BookOpen size={18} />, label: 'Enrolled', value: enrolled.length, sub: `${completedCourses.length} completed`, color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' },
    { icon: <Zap size={18} />, label: 'Points', value: points.toLocaleString(), sub: `${tier.icon} ${tier.tier}`, color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' },
    { icon: <Target size={18} />, label: 'Lessons Done', value: totalLessons, sub: 'all courses', color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' },
    { icon: <Trophy size={18} />, label: 'Avg Quiz', value: `${avgQuiz}%`, sub: `${Object.keys(quizScores).length} quizzes`, color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400' },
    { icon: <Award size={18} />, label: 'Badges', value: badges.length, sub: 'unlocked', color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400' },
    { icon: <TrendingUp size={18} />, label: 'Completed', value: completedCourses.length, sub: `${enrolled.length - completedCourses.length} in progress`, color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          className="card p-4"
        >
          <div className={`w-8 h-8 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
            {s.icon}
          </div>
          <div className="text-xl font-bold text-slate-900 dark:text-white leading-none">{s.value}</div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">{s.label}</div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{s.sub}</div>
        </motion.div>
      ))}
    </div>
  )
}
