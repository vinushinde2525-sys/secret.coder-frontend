import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'
import { useDarkMode } from '../../hooks'
import { Moon, Sun, Menu, X, BookOpen, Search, Bell, ChevronDown, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from '../ui/MagneticButton'

const NAV_LINKS = [
  { to: '/',            label: 'Home',        end: true },
  { to: '/courses',     label: 'Courses' },
  { to: '/dashboard',   label: 'Dashboard' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/achievements', label: 'Achievements' },
]

const PAGES_LINKS = [
  { to: '/profile',     label: 'Profile' },
  { to: '/testimonial', label: 'Reviews' },
  { to: '/instructor',  label: 'Teach With Us' },
  { to: '/about',       label: 'About' },
  { to: '/contact',     label: 'Contact' },
]

export default function Navbar() {
  const { navOpen, setNavOpen, toggleNav, points, enrolled } = useAppStore()
  const { darkMode, toggleDark } = useDarkMode()
  const [pagesOpen, setPagesOpen] = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal]   = useState('')
  const location  = useLocation()
  const dropRef   = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => { setNavOpen(false); setPagesOpen(false) }, [location.pathname])

  useEffect(() => {
    const h = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setPagesOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])

  // Close on escape
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'Escape') { setSearchOpen(false); setNavOpen(false); setPagesOpen(false) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60'
            : 'bg-transparent'
        }`}
      >
        <div className="page-container">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-glow-sm group-hover:scale-105 transition-transform">
                <BookOpen size={14} className="text-white" />
              </div>
              <span className="font-bold text-[15px] text-slate-900 dark:text-white tracking-tight">
                Secret<span className="text-indigo-500">Coder</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map(({ to, label, end }) => (
                <NavLink key={to} to={to} end={end}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-[13.5px] font-medium transition-all duration-150 ${
                      isActive
                        ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`
                  }
                >{label}</NavLink>
              ))}

              {/* Pages dropdown */}
              <div className="relative" ref={dropRef}>
                <button
                  onClick={() => setPagesOpen(o => !o)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-all duration-150 ${
                    pagesOpen
                      ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  Pages
                  <ChevronDown size={13} className={`transition-transform duration-200 ${pagesOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {pagesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute top-full left-0 mt-1.5 w-44 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden py-1 z-50"
                    >
                      {PAGES_LINKS.map(({ to, label }) => (
                        <NavLink key={to} to={to}
                          className={({ isActive }) =>
                            `flex items-center px-3 py-2 text-[13px] font-medium transition-colors ${
                              isActive
                                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                            }`
                          }
                        >{label}</NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1.5">
              {/* Points */}
              <div className="hidden sm:flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full text-xs font-semibold border border-amber-100 dark:border-amber-800/50">
                <Zap size={11} className="fill-current" />
                {points.toLocaleString()}
              </div>

              {/* Search */}
              <button
                onClick={() => setSearchOpen(o => !o)}
                className="p-2 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <Search size={16} />
              </button>

              {/* Dark mode */}
              <button
                onClick={toggleDark}
                className="p-2 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* Bell */}
              {enrolled.length > 0 && (
                <Link to="/dashboard" className="relative hidden sm:flex p-2 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  <Bell size={16} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full" />
                </Link>
              )}

              {/* Auth */}
              <div className="hidden sm:flex items-center gap-1.5 ml-1">
                <Link to="/login" className="btn btn-ghost btn-sm text-[13px]">Log in</Link>
                <MagneticButton as={Link} to="/signup" strength={0.3} className="btn btn-primary btn-sm text-[13px]">Sign up</MagneticButton>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={toggleNav}
                className="lg:hidden p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                {navOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Search bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-3 pt-1">
                  <div className="relative">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      ref={searchRef}
                      type="text"
                      placeholder="Search courses, topics..."
                      value={searchVal}
                      onChange={e => setSearchVal(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' && searchVal.trim()) {
                          window.location.href = `/courses?q=${encodeURIComponent(searchVal)}`
                        }
                      }}
                      className="input pl-10 pr-10 text-[13.5px]"
                    />
                    <button onClick={() => setSearchOpen(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5">
                      <X size={13} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-14" />

      {/* Mobile overlay */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="menu-overlay lg:hidden"
            onClick={() => setNavOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-72 bg-white dark:bg-slate-950 z-50 shadow-2xl border-l border-slate-100 dark:border-slate-800 lg:hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
              <Link to="/" className="flex items-center gap-2" onClick={() => setNavOpen(false)}>
                <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
                  <BookOpen size={12} className="text-white" />
                </div>
                <span className="font-bold text-sm text-slate-900 dark:text-white">Secret<span className="text-indigo-500">Coder</span></span>
              </Link>
              <button onClick={() => setNavOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X size={16} />
              </button>
            </div>

            <div className="p-4 overflow-y-auto h-full pb-24 space-y-6">
              {/* Points */}
              <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 px-3 py-2.5 rounded-lg text-xs font-semibold border border-amber-100 dark:border-amber-800/40">
                <Zap size={13} className="fill-current" />
                {points.toLocaleString()} points earned
              </div>

              {/* Nav */}
              <div className="space-y-0.5">
                {NAV_LINKS.map(({ to, label, end }) => (
                  <NavLink key={to} to={to} end={end}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                  >{label}</NavLink>
                ))}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-0.5">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 px-3">Pages</p>
                {PAGES_LINKS.map(({ to, label }) => (
                  <NavLink key={to} to={to}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                  >{label}</NavLink>
                ))}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
                <Link to="/login"  className="btn btn-secondary w-full justify-center text-[13px]">Log in</Link>
                <Link to="/signup" className="btn btn-primary w-full justify-center text-[13px]">Sign up free</Link>
              </div>

              {/* Dark toggle */}
              <div className="flex items-center justify-between px-1">
                <span className="text-sm text-slate-500 dark:text-slate-400">Dark mode</span>
                <button
                  onClick={toggleDark}
                  className={`relative w-10 h-5.5 rounded-full transition-colors ${darkMode ? 'bg-indigo-500' : 'bg-slate-200'}`}
                  style={{ height: '22px' }}
                >
                  <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform ${darkMode ? 'translate-x-4' : ''}`} style={{ width: '18px', height: '18px' }} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
