import { useState, useEffect, Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Users, BookOpen, Award, Zap, CheckCircle, ChevronRight, Play } from 'lucide-react'
import CourseCard from '../components/course/CourseCard'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import TextReveal from '../components/ui/TextReveal'
import MagneticButton from '../components/ui/MagneticButton'
import VideoBackground from '../components/ui/VideoBackground'
import { useAppStore } from '../store/useAppStore'
import { COURSES, CATEGORIES, TESTIMONIALS } from '../data/courses'
import { formatLearners } from '../utils/helpers'

const HeroScene = lazy(() => import('../components/three/HeroScene'))

const FEATURES = [
  { icon: '📚', title: 'Learn Anything', desc: 'Web dev, data science, cloud, AI, and more — all in one place.' },
  { icon: '🆓', title: 'Mostly Free', desc: 'Hundreds of hours of quality content, free to start anytime.' },
  { icon: '⚡', title: 'Earn Points', desc: 'Gamified learning with XP, badges, and a live leaderboard.' },
  { icon: '🏆', title: 'Get Certified', desc: 'Downloadable certificates after every completed course.' },
]

const STATS = [
  { value: 5, suffix: 'M+', label: 'Learners' },
  { value: 12, suffix: '+', label: 'Courses' },
  { value: 100, suffix: '%', label: 'Free to Start' },
  { value: null, display: '∞', label: 'Points to Earn' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

export default function Home() {
  const { points, enrolled } = useAppStore()
  const [activeCat, setActiveCat] = useState('all')
  const [testIdx, setTestIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTestIdx(i => (i + 1) % TESTIMONIALS.length), 5000)
    return () => clearInterval(id)
  }, [])

  const filteredCourses = activeCat === 'all'
    ? COURSES.slice(0, 8)
    : COURSES.filter(c => c.category === activeCat).slice(0, 8)

  const t = TESTIMONIALS[testIdx]

  return (
    <div>
      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-950">
        {/* Cinematic space video backdrop */}
        <VideoBackground tint="indigo" />

        {/* 3D canvas layered above video */}
        <div className="absolute inset-0 z-0 opacity-70">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 z-[1] bg-gradient-to-t from-slate-950 to-transparent" />

        <div className="page-container relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  Free coding education for everyone
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-5">
                <TextReveal text="Learn to code." delay={0.1} />{' '}
                <TextReveal text="Launch your career." delay={0.35} className="gradient-text" />
              </h1>

              <motion.p variants={fadeUp} className="text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
                Master tech skills with 12+ free courses. Earn certificates, track progress, and compete on the leaderboard.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <MagneticButton as={Link} to="/courses" strength={0.2} className="btn btn-primary btn-lg gap-2">
                  Start Learning Free <ArrowRight size={16} />
                </MagneticButton>
                <Link to="/about" className="btn btn-lg text-white border border-white/20 bg-white/5 hover:bg-white/10 gap-2">
                  <Play size={16} /> How it Works
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-6 mt-10">
                {STATS.map(({ value, suffix, display, label }) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-white">
                      {display ?? <AnimatedCounter value={value} suffix={suffix} />}
                    </div>
                    <div className="text-xs text-slate-400">{label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
        <div className="page-container">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURES.map((f) => (
              <motion.div key={f.title} variants={fadeUp}
                className="card-flat p-5 hover:border-indigo-100 dark:hover:border-indigo-900/40 transition-all group"
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-[14px] text-slate-900 dark:text-white mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{f.title}</h3>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── COURSES ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50 dark:bg-[#080d1a]">
        <div className="page-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-label">Courses</p>
              <h2 className="section-title">Explore top courses</h2>
            </div>
            <Link to="/courses" className="btn btn-secondary btn-sm gap-1.5 self-start">
              View all courses <ChevronRight size={14} />
            </Link>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveCat('all')}
              className={activeCat === 'all' ? 'chip-active' : 'chip-inactive'}
            >All</button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={activeCat === cat.id ? 'chip-active' : 'chip-inactive'}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeCat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY US ────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-label">Why SecretCoder</p>
              <h2 className="section-title mb-6">Built differently for serious learners</h2>
              <div className="space-y-4">
                {[
                  { title: 'Interactive lessons', desc: 'Videos, quizzes, notes — all in one streamlined experience.' },
                  { title: 'Gamified progression', desc: 'Earn XP, unlock badges, and climb the leaderboard as you learn.' },
                  { title: 'Real certificates', desc: 'Downloadable, verifiable proof of your accomplishments.' },
                  { title: 'Free to start', desc: 'No credit card. No trial. Just learn.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={12} className="text-indigo-500" />
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-slate-800 dark:text-slate-200">{title}</p>
                      <p className="text-[13px] text-slate-500 dark:text-slate-400">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-3">
                <Link to="/courses" className="btn btn-primary gap-2">Browse Courses <ArrowRight size={15} /></Link>
                <Link to="/about" className="btn btn-ghost">Learn more</Link>
              </div>
            </motion.div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: '5M+', label: 'Active Learners', icon: <Users size={20} />, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' },
                { value: '12+', label: 'Free Courses', icon: <BookOpen size={20} />, color: 'text-violet-500 bg-violet-50 dark:bg-violet-900/20' },
                { value: '98%', label: 'Completion Rate', icon: <Award size={20} />, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
                { value: '∞', label: 'XP to Earn', icon: <Zap size={20} />, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' },
              ].map(({ value, label, icon, color }) => (
                <div key={label} className="card p-5">
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>{icon}</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50 dark:bg-[#080d1a] overflow-hidden">
        <div className="page-container">
          <div className="text-center mb-12">
            <p className="section-label">Reviews</p>
            <h2 className="section-title">Learners love SecretCoder</h2>
          </div>
          <motion.div
            key={testIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto card p-8 text-center"
          >
            <div className="flex justify-center gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={16} fill="#F59E0B" className="text-amber-400" />
              ))}
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed italic mb-6">"{t.text}"</p>
            <div className="flex items-center justify-center gap-3">
              <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-indigo-100 dark:border-indigo-800" />
              <div className="text-left">
                <div className="font-semibold text-sm text-slate-900 dark:text-white">{t.name}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </div>
            </div>
            {/* Dots */}
            <div className="flex justify-center gap-1.5 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setTestIdx(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === testIdx ? 'w-4 bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-2xl bg-indigo-600 p-12 text-center">
            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '24px 24px'
              }}
            />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">Ready to start learning?</h2>
              <p className="text-indigo-200 mb-8 text-[15px] max-w-lg mx-auto">Join 5M+ learners. Free courses, real skills, verified certificates.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/signup" className="btn btn-lg bg-white text-indigo-700 hover:bg-indigo-50 font-semibold gap-2">
                  Get Started — Free <ArrowRight size={16} />
                </Link>
                <Link to="/courses" className="btn btn-lg text-white border border-white/30 bg-white/10 hover:bg-white/20">
                  Browse Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
