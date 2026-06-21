import { useState, Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Pencil, Save, BookOpen, Trophy, Zap, Award, Calendar, Mail } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { COURSES } from '../data/courses'
import { getPointsTier, formatDate } from '../utils/helpers'
import PageHeader from '../components/common/PageHeader'
import ProgressBar from '../components/common/ProgressBar'

const ProfileScene = lazy(() => import('../components/three/ProfileScene'))

const AVATARS = ['👨‍💻', '👩‍💻', '🧑‍🚀', '🦊', '🐺', '🦉', '🐯', '🐼']

export default function Profile() {
  const { user, updateUser, enrolled, points, badges, isCourseComplete } = useAppStore()
  const [editing, setEditing] = useState(false)
  const [name, setName]   = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [avatar, setAvatar] = useState(user.avatar)

  const tier = getPointsTier(points)
  const completedCount = enrolled.filter(id => isCourseComplete(id)).length
  const enrolledCourses = COURSES.filter(c => enrolled.includes(c.id))

  const handleSave = () => {
    updateUser({ name, email, avatar })
    setEditing(false)
    toast.success('Profile updated!')
  }

  return (
    <>
      <PageHeader
        title="My Profile"
        breadcrumbs={[{ label: 'Profile' }]}
        dark
        scene={<Suspense fallback={null}><ProfileScene /></Suspense>}
      />

      <div className="page-container py-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Profile card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 text-center sticky top-20"
            >
              <div className="relative inline-block mb-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-4xl shadow-glow mx-auto animate-float">
                  {avatar}
                </div>
              </div>

              {editing ? (
                <div className="space-y-3 text-left">
                  <div>
                    <label className="label">Avatar</label>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {AVATARS.map(a => (
                        <button key={a} onClick={() => setAvatar(a)}
                          className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${avatar === a ? 'bg-indigo-100 dark:bg-indigo-900/40 ring-2 ring-indigo-500' : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                        >{a}</button>
                      ))}
                    </div>
                  </div>
                  <div><label className="label">Name</label><input className="input" value={name} onChange={e => setName(e.target.value)} /></div>
                  <div><label className="label">Email</label><input className="input" value={email} onChange={e => setEmail(e.target.value)} /></div>
                  <button onClick={handleSave} className="btn btn-primary w-full gap-2 mt-1"><Save size={14} /> Save Changes</button>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h2>
                  <p className="text-[12.5px] text-slate-400 flex items-center justify-center gap-1.5 mt-1">
                    <Mail size={11} /> {user.email}
                  </p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="text-xl">{tier.icon}</span>
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{tier.tier}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1 mt-2">
                    <Calendar size={10} /> Joined {formatDate(user.joinDate)}
                  </p>
                  <button onClick={() => setEditing(true)} className="btn btn-secondary btn-sm w-full gap-2 mt-5">
                    <Pencil size={12} /> Edit Profile
                  </button>
                </>
              )}
            </motion.div>
          </div>

          {/* Stats + courses */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { icon: <BookOpen size={16} />, label: 'Enrolled', val: enrolled.length, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' },
                { icon: <Trophy size={16} />, label: 'Completed', val: completedCount, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' },
                { icon: <Zap size={16} />, label: 'Points', val: points.toLocaleString(), color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
                { icon: <Award size={16} />, label: 'Badges', val: badges.length, color: 'text-pink-500 bg-pink-50 dark:bg-pink-900/20' },
              ].map(({ icon, label, val, color }) => (
                <div key={label} className="card p-4">
                  <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center mb-2.5`}>{icon}</div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white">{val}</div>
                  <div className="text-[11px] text-slate-400">{label}</div>
                </div>
              ))}
            </motion.div>

            <div>
              <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4">My Courses</h3>
              {enrolledCourses.length === 0 ? (
                <div className="card p-8 text-center">
                  <p className="text-sm text-slate-400 mb-3">You haven't enrolled in any courses yet.</p>
                  <Link to="/courses" className="btn btn-primary btn-sm">Browse Courses</Link>
                </div>
              ) : (
                <div className="card divide-y divide-slate-50 dark:divide-slate-800/60">
                  {enrolledCourses.map(c => (
                    <Link key={c.id} to={`/courses/${c.id}`} className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <img src={c.img} alt={c.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-semibold text-slate-800 dark:text-slate-100 truncate">{c.title}</div>
                        <ProgressBar value={isCourseComplete(c.id) ? 100 : 0} size="xs" className="mt-1.5 max-w-[160px]" />
                      </div>
                      {isCourseComplete(c.id) && <span className="badge-free flex-shrink-0">Completed</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
