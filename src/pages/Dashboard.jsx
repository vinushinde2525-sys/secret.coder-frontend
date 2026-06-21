import { Link } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import DashboardStats from '../components/dashboard/DashboardStats'
import CourseCard from '../components/course/CourseCard'
import ProgressBar from '../components/common/ProgressBar'
import { EmptyState } from '../components/common/index.jsx'
import { useAppStore } from '../store/useAppStore'
import { COURSES, ACHIEVEMENTS } from '../data/courses'
import { getPointsTier, formatDate } from '../utils/helpers'
import PageHeader from '../components/common/PageHeader'
import { Trophy, Award, Clock } from 'lucide-react'

const DashboardScene = lazy(() => import('../components/three/DashboardScene'))

export default function Dashboard() {
  const { user, enrolled, progress, points, badges, quizScores, bookmarks, getCourseProgress, isCourseComplete } = useAppStore()
  const tier = getPointsTier(points)

  const enrolledCourses   = COURSES.filter(c => enrolled.includes(c.id))
  const inProgress        = enrolledCourses.filter(c => !isCourseComplete(c.id) && (progress[c.id]?.completed?.length || 0) > 0)
  const completedCourses  = enrolledCourses.filter(c => isCourseComplete(c.id))
  const bookmarkedCourses = COURSES.filter(c => bookmarks.includes(c.id))

  const chartData = enrolledCourses.map(c => ({
    name: c.title.split(' ').slice(0, 2).join(' '),
    progress: getCourseProgress(c.id),
    quiz: quizScores[c.id] || 0,
  }))

  const achievements = ACHIEVEMENTS.map(a => ({ ...a, earned: badges.includes(a.id) }))

  const enrolledCats = [...new Set(enrolledCourses.map(c => c.category))]
  const recommended  = COURSES.filter(c => !enrolled.includes(c.id) && (enrolledCats.includes(c.category) || enrolledCourses.length === 0)).slice(0, 4)

  const TIERS = [
    { tier: '🌱 Starter', min: 0, max: 99 },
    { tier: '🥉 Bronze', min: 100, max: 499 },
    { tier: '🥈 Silver', min: 500, max: 999 },
    { tier: '🥇 Gold', min: 1000, max: 1999 },
    { tier: '💎 Diamond', min: 2000, max: Infinity },
  ]

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user.name}`}
        subtitle="Track your learning progress and achievements."
        breadcrumbs={[{ label: 'Dashboard' }]}
        dark
        video="cyan"
        scene={<DashboardScene />}
      />

      <div className="page-container py-8 pb-16 space-y-8">
        <DashboardStats />

        {/* Points + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">Your Tier</h3>
            <div className="text-center mb-5">
              <div className="text-4xl mb-1">{tier.icon}</div>
              <div className="text-base font-bold text-slate-900 dark:text-white">{tier.tier}</div>
              <div className="text-xs text-slate-400">{points.toLocaleString()} pts</div>
            </div>
            <div className="space-y-1.5">
              {TIERS.map(t => (
                <div key={t.tier}
                  className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] ${
                    points >= t.min && points <= t.max
                      ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-semibold'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <span>{t.tier}</span>
                  <span>{t.max === Infinity ? `${t.min}+` : `${t.min}–${t.max}`}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 lg:col-span-2">
            <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">Progress Overview</h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData} margin={{ top: 5, right: 0, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" strokeOpacity={0.5} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', fontSize: '12px', color: '#f8fafc' }}
                    cursor={{ fill: 'rgba(99,102,241,0.05)' }}
                  />
                  <Bar dataKey="progress" name="Progress %" fill="#6366f1" radius={[4,4,0,0]} />
                  <Bar dataKey="quiz" name="Quiz %" fill="#8b5cf6" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState icon="📊" title="No data yet" description="Enroll in a course to see progress." />
            )}
          </div>
        </div>

        {/* In Progress */}
        {inProgress.length > 0 && (
          <div>
            <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock size={16} className="text-indigo-500" /> Continue Learning
            </h2>
            <div className="card divide-y divide-slate-100 dark:divide-slate-800">
              {inProgress.map(course => (
                <div key={course.id} className="flex items-center gap-4 p-4">
                  <img src={course.img} alt={course.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-slate-900 dark:text-white hover:text-indigo-600 transition-colors line-clamp-1">
                      {course.title}
                    </Link>
                    <ProgressBar value={getCourseProgress(course.id)} showLabel className="mt-2" />
                  </div>
                  <Link to={`/lesson/${course.id}/1`} className="btn btn-primary btn-sm flex-shrink-0">Resume</Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        <div>
          <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Award size={16} className="text-indigo-500" /> Achievements
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {achievements.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className={`card-flat p-3 text-center transition-all ${a.earned ? 'border-indigo-100 dark:border-indigo-800/50' : 'opacity-40'}`}
              >
                <div className="text-2xl mb-1.5">{a.icon}</div>
                <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 leading-tight">{a.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{a.earned ? '✓ Earned' : a.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Completed courses */}
        {completedCourses.length > 0 && (
          <div>
            <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Trophy size={16} className="text-amber-500" /> Completed Courses
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {completedCourses.map(c => (
                <CourseCard key={c.id} course={c} showProgress />
              ))}
            </div>
          </div>
        )}

        {/* Bookmarks */}
        {bookmarkedCourses.length > 0 && (
          <div>
            <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4">Saved Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {bookmarkedCourses.map(c => <CourseCard key={c.id} course={c} />)}
            </div>
          </div>
        )}

        {/* Recommended */}
        {recommended.length > 0 && (
          <div>
            <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4">Recommended for You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map(c => <CourseCard key={c.id} course={c} />)}
            </div>
          </div>
        )}

        {enrolled.length === 0 && (
          <EmptyState
            icon="📚"
            title="No courses enrolled"
            description="Browse our catalog and start your first course."
            action={<Link to="/courses" className="btn btn-primary">Browse Courses</Link>}
          />
        )}
      </div>
    </>
  )
}
