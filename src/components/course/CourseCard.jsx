import { Link } from 'react-router-dom'
import { Bookmark, BookmarkCheck, Star, Clock, Users, BarChart2, Play, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'
import ProgressBar from '../common/ProgressBar'
import { formatLearners, formatDuration, levelColor, getCourseGradient, getStars } from '../../utils/helpers'

export default function CourseCard({ course, showProgress = false, compact = false }) {
  const { toggleBookmark, isBookmarked, isEnrolled, getCourseProgress } = useAppStore()
  const bookmarked = isBookmarked(course.id)
  const enrolled   = isEnrolled(course.id)
  const progress   = getCourseProgress(course.id)
  const { full, half } = getStars(course.rating)
  const gradient   = getCourseGradient(course.id)

  if (compact) return (
    <Link to={`/courses/${course.id}`}
      className="flex gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all group"
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex-shrink-0 overflow-hidden`}>
        <img src={course.img} alt={course.title} className="w-full h-full object-cover opacity-80" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
        <p className="text-xs text-slate-400 mt-0.5">{course.instructor}</p>
        {showProgress && <div className="mt-1.5"><ProgressBar value={progress} size="xs" /></div>}
      </div>
    </Link>
  )

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="card-hover group overflow-hidden flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden flex-shrink-0">
        <div className={`h-44 bg-gradient-to-br ${gradient}`}>
          <img
            src={course.img}
            alt={course.title}
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Hover play */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <Link to={`/courses/${course.id}`}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <Play size={16} className="text-indigo-600 ml-0.5" fill="currentColor" />
          </Link>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={course.type === 'FREE' ? 'badge-free' : 'badge-paid'}>
            {course.type === 'FREE' ? 'Free' : `₹${course.price}`}
          </span>
          {course.badge && (
            <span className={course.badge === 'HOT' ? 'badge-hot' : course.badge === 'NEW' ? 'badge-new' : 'badge-paid'}>
              {course.badge}
            </span>
          )}
        </div>

        {/* Bookmark */}
        <button
          onClick={(e) => { e.preventDefault(); toggleBookmark(course.id) }}
          className="absolute top-3 right-3 w-7 h-7 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center shadow hover:scale-110 transition-all"
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {bookmarked
            ? <BookmarkCheck size={13} className="text-indigo-500" fill="currentColor" />
            : <Bookmark size={13} className="text-slate-500" />
          }
        </button>

        {enrolled && showProgress && (
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-2">
            <ProgressBar value={progress} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2.5">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${levelColor(course.level)}`}>
            {course.level}
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Clock size={11} /> {formatDuration(course.duration)}
          </span>
        </div>

        <Link to={`/courses/${course.id}`}>
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-[13.5px] leading-snug mb-1 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="text-xs text-slate-400 mb-3">{course.instructor}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-xs font-bold text-amber-500">{course.rating}</span>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: full }).map((_, i) => <Star key={i} size={11} fill="#F59E0B" className="text-amber-400" />)}
            {half === 1 && <Star size={11} fill="#F59E0B" className="text-amber-400 opacity-50" />}
            {Array.from({ length: 5 - full - half }).map((_, i) => <Star key={i} size={11} className="text-slate-200 dark:text-slate-700" />)}
          </div>
          <span className="text-[11px] text-slate-400">({course.ratingCount.toLocaleString()})</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-auto pt-3 border-t border-slate-50 dark:border-slate-800">
          <span className="flex items-center gap-1"><Users size={11} /> {formatLearners(course.learners)}</span>
          <span className="flex items-center gap-1"><BarChart2 size={11} /> {course.lessons} lessons</span>
          <span className="ml-auto flex items-center gap-1 font-semibold text-indigo-500">
            <Zap size={10} className="fill-current" /> {course.points}
          </span>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className={`mt-3 btn btn-sm w-full justify-center text-[12.5px] ${enrolled ? 'btn-outline' : 'btn-primary'}`}
        >
          {enrolled ? (progress > 0 ? `Continue — ${progress}%` : 'Start Learning') : 'View Course'}
        </Link>
      </div>
    </motion.div>
  )
}
