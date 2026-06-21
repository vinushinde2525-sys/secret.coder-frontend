import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Clock, Users, BarChart2, Star, Play, CheckCircle, Lock, Bookmark, BookmarkCheck, ArrowRight, Award, Zap, ChevronRight } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import ProgressBar from '../components/common/ProgressBar'
import StarRating from '../components/common/StarRating'
import GlassCard from '../components/ui/GlassCard'
import MagneticButton from '../components/ui/MagneticButton'
import { COURSES } from '../data/courses'
import { formatLearners, formatDuration, levelColor, getStars, getCourseGradient } from '../utils/helpers'
import toast from 'react-hot-toast'

const CourseDetailScene = lazy(() => import('../components/three/CourseDetailScene'))

const TABS = ['Overview', 'Curriculum', 'Instructor', 'Reviews']
const ACCENTS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9']

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = COURSES.find(c => c.id === parseInt(id))
  const { enrollCourse, toggleBookmark, rateCourse, isEnrolled, isBookmarked, getCourseProgress, ratings } = useAppStore()
  const [activeTab, setActiveTab] = useState('Overview')

  if (!course) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center">
      <div className="text-4xl">😕</div>
      <h2 className="font-semibold text-slate-800 dark:text-slate-200">Course not found</h2>
      <Link to="/courses" className="btn btn-primary btn-sm">Browse All Courses</Link>
    </div>
  )

  const enrolled   = isEnrolled(course.id)
  const bookmarked = isBookmarked(course.id)
  const progress   = getCourseProgress(course.id)
  const myRating   = ratings[course.id] || 0
  const gradient   = getCourseGradient(course.id)
  const accent     = ACCENTS[course.id % ACCENTS.length]
  const { full, half } = getStars(course.rating)

  const handleEnroll = () => {
    enrollCourse(course.id)
    toast.success(`Enrolled in "${course.title}"!`)
    setTimeout(() => navigate(`/lesson/${course.id}/1`), 500)
  }

  const handleRate = (rating) => {
    rateCourse(course.id, rating)
    toast.success(`Rated ${rating}/5 — thank you!`)
  }

  return (
    <>
      {/* ── Hero banner ─────────────────────────────────────────────────── */}
      <div className="relative h-[340px] md:h-[400px] overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 opacity-90">
          <Suspense fallback={null}><CourseDetailScene accentColor={accent} /></Suspense>
        </div>
        <div className={`absolute inset-0 z-[1] bg-gradient-to-br ${gradient} opacity-25`} />
        <img src={course.img} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" loading="lazy" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="page-container relative z-10 h-full flex flex-col justify-end pb-8">
          <nav className="flex items-center gap-1 mb-4 text-xs text-slate-500">
            <Link to="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <ChevronRight size={12} className="text-slate-700" />
            <Link to="/courses" className="hover:text-slate-300 transition-colors">Courses</Link>
            <ChevronRight size={12} className="text-slate-700" />
            <span className="text-slate-300">{course.title}</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${levelColor(course.level)}`}>{course.level}</span>
              {course.badge && <span className={course.badge === 'HOT' ? 'badge-hot' : course.badge === 'NEW' ? 'badge-new' : 'badge-paid'}>{course.badge}</span>}
              <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {formatDuration(course.duration)}</span>
              <span className="text-xs text-slate-400 flex items-center gap-1"><Users size={12} /> {formatLearners(course.learners)}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight max-w-2xl leading-tight">{course.title}</h1>
            <p className="text-sm text-slate-300 mt-2">by {course.instructor}</p>
          </motion.div>
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────────────────── */}
      <div className="page-container py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main */}
          <div className="lg:col-span-2 space-y-5 -mt-20 relative z-10">
            {/* Floating glass info strip */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <GlassCard className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3" glow="indigo" hover={false}>
                {[
                  { label: 'Level', val: course.level },
                  { label: 'Duration', val: formatDuration(course.duration) },
                  { label: 'Lessons', val: course.lessons_data.length },
                  { label: 'Certificate', val: '✓ Included' },
                ].map(({ label, val }) => (
                  <div key={label} className="text-center">
                    <div className="font-semibold text-[13px] text-slate-800 dark:text-slate-100">{val}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{label}</div>
                  </div>
                ))}
              </GlassCard>
            </motion.div>

            {/* Tabs */}
            <div className="card overflow-hidden">
              <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto no-scrollbar">
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`relative px-5 py-3 text-[13px] font-medium whitespace-nowrap transition-all ${
                      activeTab === tab ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div layoutId="courseTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                    )}
                  </button>
                ))}
              </div>

              <div className="p-5">
                <AnimatePresence mode="wait">
                  {activeTab === 'Overview' && (
                    <motion.div key="ov" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-3">About this course</h3>
                      <p className="text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {course.description} This comprehensive course will take you from beginner to confident practitioner with hands-on exercises and real-world projects.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'Curriculum' && (
                    <motion.div key="cur" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-1.5">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white">Curriculum</h3>
                        <span className="text-xs text-slate-400">{course.lessons_data.length} lessons</span>
                      </div>
                      {course.lessons_data.map((lesson, i) => (
                        <motion.div
                          key={lesson.id}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ delay: i * 0.03 }}
                          whileHover={{ x: 2 }}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                            lesson.free || enrolled
                              ? 'border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800/40 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10'
                              : 'border-slate-50 dark:border-slate-800/50 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              lesson.free ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500' :
                              enrolled ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500' :
                              'bg-slate-100 dark:bg-slate-800 text-slate-400'
                            }`}>
                              {lesson.free || enrolled ? <Play size={11} /> : <Lock size={11} />}
                            </div>
                            <div>
                              <div className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{lesson.title}</div>
                              <div className="text-[11px] text-slate-400">{lesson.duration}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {lesson.free && <span className="badge-free text-[10px]">Free</span>}
                            {enrolled && (
                              <Link to={`/lesson/${course.id}/${lesson.id}`} className="btn btn-ghost btn-sm text-[12px] text-indigo-500">Start →</Link>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'Instructor' && (
                    <motion.div key="ins" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <div className="flex gap-4 mb-4">
                        <img src={course.instructorImg} alt={course.instructor}
                          className="w-16 h-16 rounded-xl object-cover border-2 border-indigo-100 dark:border-indigo-800 flex-shrink-0"
                          onError={e => { e.target.src = '/img/testimonial-1.jpg' }}
                        />
                        <div>
                          <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white">{course.instructor}</h3>
                          <p className="text-[12px] text-slate-400 mb-2">Expert Instructor at SecretCoder</p>
                          <div className="flex flex-wrap gap-3 text-[12px] text-slate-500 dark:text-slate-400">
                            <span className="flex items-center gap-1"><Star size={12} className="text-amber-400" /> 4.8 Rating</span>
                            <span className="flex items-center gap-1"><Users size={12} /> 1,500+ Students</span>
                            <span className="flex items-center gap-1"><BookOpen size={12} /> 8 Courses</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {course.instructor} is a seasoned industry professional and passionate educator dedicated to making complex topics accessible. Their courses blend theory with hands-on practice, helping thousands of learners achieve their career goals.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'Reviews' && (
                    <motion.div key="rev" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <div className="flex items-center gap-5 mb-5">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-slate-900 dark:text-white">{course.rating}</div>
                          <div className="flex gap-0.5 justify-center mt-1">
                            {Array.from({ length: full }).map((_, i) => <Star key={i} size={13} fill="#F59E0B" className="text-amber-400" />)}
                            {half === 1 && <Star size={13} fill="#F59E0B" className="text-amber-400 opacity-50" />}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1">{course.ratingCount.toLocaleString()} ratings</div>
                        </div>
                      </div>
                      {enrolled ? (
                        <div>
                          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 mb-2">Rate this course</p>
                          <StarRating courseId={course.id} initialRating={myRating} onRate={handleRate} size={22} />
                        </div>
                      ) : (
                        <p className="text-sm text-slate-400">Enroll to leave a rating.</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Sticky sidebar */}
          <div>
            <GlassCard className="p-5 sticky top-18 space-y-4" glow="indigo" hover={false}>
              <div className={`h-36 rounded-xl overflow-hidden bg-gradient-to-br ${gradient}`}>
                <img src={course.img} alt={course.title} className="w-full h-full object-cover opacity-80" loading="lazy" />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {course.price === 0 ? 'Free' : `₹${course.price}`}
                </span>
                {course.price > 0 && <span className="text-sm text-slate-400 line-through">₹{course.price + 200}</span>}
                {course.price === 0 && <span className="badge-free">No credit card</span>}
              </div>

              {enrolled && progress > 0 && <ProgressBar value={progress} showLabel size="md" />}

              {enrolled ? (
                <MagneticButton as={Link} to={`/lesson/${course.id}/1`} strength={0.15} className="btn btn-primary w-full justify-center gap-2">
                  {progress > 0 ? '▶ Continue' : '▶ Start Course'}
                </MagneticButton>
              ) : (
                <MagneticButton as="button" onClick={handleEnroll} strength={0.15} className="btn btn-primary w-full justify-center gap-2">
                  Enroll Now — Free <ArrowRight size={15} />
                </MagneticButton>
              )}

              <button
                onClick={() => toggleBookmark(course.id)}
                className={`btn w-full justify-center gap-2 ${bookmarked ? 'btn-outline' : 'btn-secondary'}`}
              >
                {bookmarked ? <BookmarkCheck size={14} fill="currentColor" /> : <Bookmark size={14} />}
                {bookmarked ? 'Saved' : 'Save for Later'}
              </button>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { icon: <Clock size={13} />, label: 'Duration', val: formatDuration(course.duration) },
                  { icon: <BookOpen size={13} />, label: 'Lessons', val: course.lessons_data.length },
                  { icon: <BarChart2 size={13} />, label: 'Level', val: course.level },
                  { icon: <Users size={13} />, label: 'Enrolled', val: formatLearners(course.learners) },
                  { icon: <Award size={13} />, label: 'Certificate', val: 'Included' },
                  { icon: <Zap size={13} className="fill-current text-indigo-500" />, label: 'Points', val: `${course.points} XP` },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 text-[12.5px]">
                    <span className="flex items-center gap-2 text-slate-400">{icon} {label}</span>
                    <span className="font-medium text-slate-700 dark:text-slate-200">{val}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </>
  )
}
