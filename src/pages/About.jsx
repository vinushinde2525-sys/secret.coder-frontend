import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import { Target, Zap, Users, Award, BookOpen, Globe, ArrowRight } from 'lucide-react'

const VALUES = [
  { icon: <Target size={18} />, title: 'Accessibility', desc: 'Education for everyone — free quality content, no barriers.' },
  { icon: <Zap size={18} />, title: 'Gamification', desc: 'Points, badges, and leaderboards make learning genuinely engaging.' },
  { icon: <Users size={18} />, title: 'Community', desc: 'A global network of learners helping each other grow.' },
  { icon: <Award size={18} />, title: 'Excellence', desc: 'Expert-curated courses with industry-standard quality.' },
]

const STATS = [
  { val: '5M+', label: 'Active Learners' },
  { val: '12+', label: 'Free Courses' },
  { val: '50+', label: 'Countries' },
  { val: '100K+', label: 'Certificates Issued' },
]

export function About() {
  return (
    <>
      <PageHeader title="About SecretCoder" subtitle="Free, quality coding education for everyone." breadcrumbs={[{ label: 'About' }]} />

      <div className="page-container py-10 pb-16 space-y-16">
        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="section-label">Our Mission</p>
            <h2 className="section-title mb-4">Learning should have no barriers</h2>
            <p className="text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              At SecretCoder, we believe knowledge should be accessible to every person regardless of background or location. We're building the most engaging, free tech education platform on the internet.
            </p>
            <p className="text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              From web development to data science, our courses are crafted by industry experts and delivered in a gamified environment that keeps you motivated.
            </p>
            <Link to="/courses" className="btn btn-primary gap-2">Explore Courses <ArrowRight size={15} /></Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map(({ val, label }) => (
              <div key={label} className="card p-5 text-center">
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{val}</div>
                <div className="text-xs text-slate-400 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-10">
            <p className="section-label">Core Values</p>
            <h2 className="section-title">What sets us apart</h2>
          </div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {VALUES.map((v) => (
              <motion.div
                key={v.title}
                variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}
                className="card p-5 flex gap-4"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 flex items-center justify-center flex-shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[14px] text-slate-900 dark:text-white mb-1">{v.title}</h3>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl bg-indigo-600 p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-2">Start learning today</h2>
            <p className="text-indigo-200 text-[14px] mb-6">Completely free. No credit card required.</p>
            <Link to="/signup" className="btn bg-white text-indigo-700 hover:bg-indigo-50 font-semibold">Create Free Account</Link>
          </div>
        </div>
      </div>
    </>
  )
}
