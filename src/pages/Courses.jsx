import { useEffect, Suspense, lazy } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { motion } from 'framer-motion'
import CourseCard from '../components/course/CourseCard'
import PageHeader from '../components/common/PageHeader'
import { EmptyState } from '../components/common/index.jsx'
import { useAppStore } from '../store/useAppStore'
import { useSearch } from '../hooks'
import { CATEGORIES } from '../data/courses'

const CoursesScene = lazy(() => import('../components/three/CoursesScene'))

const LEVELS = ['all', 'Beginner', 'Intermediate', 'Advanced']
const TYPES  = ['all', 'FREE', 'PAID']

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
}

export default function Courses() {
  const { searchQuery, filterCat, filterLevel, filterType, setSearch, setFilterCat, setFilterLevel, setFilterType, resetFilters } = useAppStore()
  const results  = useSearch()
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const q   = params.get('q')
    const cat = params.get('cat')
    if (q)   setSearch(q)
    if (cat) setFilterCat(cat)
  }, [])

  const hasFilters = searchQuery || filterCat !== 'all' || filterLevel !== 'all' || filterType !== 'all'

  return (
    <>
      <PageHeader
        title="Courses"
        subtitle={`${results.length} course${results.length !== 1 ? 's' : ''} — most are completely free`}
        breadcrumbs={[{ label: 'Courses' }]}
        dark
        video="violet"
        scene={<Suspense fallback={null}><CoursesScene /></Suspense>}
      />

      <div className="page-container py-8 pb-16">
        {/* Glass filter bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative -mt-16 mb-8 z-20"
        >
          <div className="rounded-2xl border border-white/20 dark:border-white/5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-xl p-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search courses, topics, instructors..."
                  value={searchQuery}
                  onChange={e => setSearch(e.target.value)}
                  className="input pl-10 bg-white/70 dark:bg-slate-800/70"
                />
                {searchQuery && (
                  <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5">
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <select
                  value={filterLevel}
                  onChange={e => setFilterLevel(e.target.value)}
                  className="input !w-auto text-[13px] bg-white/70 dark:bg-slate-800/70"
                >
                  {LEVELS.map(l => <option key={l} value={l}>{l === 'all' ? 'All Levels' : l}</option>)}
                </select>

                <select
                  value={filterType}
                  onChange={e => setFilterType(e.target.value)}
                  className="input !w-auto text-[13px] bg-white/70 dark:bg-slate-800/70"
                >
                  {TYPES.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
                </select>

                {hasFilters && (
                  <button onClick={resetFilters} className="btn btn-ghost btn-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 gap-1">
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>

            {/* Category chips */}
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button onClick={() => setFilterCat('all')} className={filterCat === 'all' ? 'chip-active' : 'chip-inactive'}>All</button>
              {CATEGORIES.map(cat => (
                <button key={cat.id} onClick={() => setFilterCat(cat.id)} className={filterCat === cat.id ? 'chip-active' : 'chip-inactive'}>
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white">{results.length}</span> courses found
          </p>
        </div>

        {results.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No courses found"
            description="Try adjusting your search or filters."
            action={<button onClick={resetFilters} className="btn btn-primary btn-sm">Clear Filters</button>}
          />
        ) : (
          <motion.div
            key={`${searchQuery}-${filterCat}-${filterLevel}-${filterType}`}
            initial="hidden"
            animate="show"
            variants={gridVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {results.map(course => (
              <motion.div key={course.id} variants={itemVariants}>
                <CourseCard course={course} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  )
}
