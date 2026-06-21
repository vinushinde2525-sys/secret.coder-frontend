import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Github, Twitter, Linkedin, Heart, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const LINKS = {
  Learn: [
    { to: '/courses', label: 'All Courses' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/achievements', label: 'Achievements' },
    { to: '/dashboard', label: 'Dashboard' },
  ],
  Company: [
    { to: '/about', label: 'About' },
    { to: '/instructor', label: 'Teach With Us' },
    { to: '/contact', label: 'Contact' },
  ],
  Community: [
    { to: '/testimonial', label: 'Reviews' },
    { to: '/profile', label: 'My Profile' },
    { to: '/login', label: 'Sign In' },
    { to: '/signup', label: 'Sign Up' },
  ],
}

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    toast.success('Subscribed! Welcome aboard 🎉')
    setEmail('')
  }

  return (
    <footer className="relative bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 mt-24 overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute -top-32 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-20 right-1/4 w-60 h-60 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="page-container py-14 relative z-10">
        {/* Newsletter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-10 mb-10 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Stay in the loop</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">New courses, features, and tips — straight to your inbox.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input md:w-64"
            />
            <button type="submit" className="btn btn-primary gap-1.5 flex-shrink-0">
              <Send size={14} /> <span className="hidden sm:inline">Subscribe</span>
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 w-fit">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
                <BookOpen size={14} className="text-white" />
              </div>
              <span className="font-bold text-[15px] text-slate-900 dark:text-white tracking-tight">
                Secret<span className="text-indigo-500">Coder</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Learn job-ready tech skills with free courses, earn certificates, and compete on the leaderboard.
            </p>
            <div className="flex items-center gap-2">
              {[
                { icon: <Github size={15} />, href: 'https://github.com' },
                { icon: <Twitter size={15} />, href: 'https://twitter.com' },
                { icon: <Linkedin size={15} />, href: 'https://linkedin.com' },
              ].map(({ icon, href }, i) => (
                <motion.a
                  key={i} href={href} target="_blank" rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-glow-sm transition-all"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {items.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            © {new Date().getFullYear()} SecretCoder. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-600 flex items-center gap-1">
            Built with <Heart size={11} className="text-red-400 fill-current" /> for learners worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
