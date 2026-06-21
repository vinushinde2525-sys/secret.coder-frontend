import { useState, useEffect, useCallback, useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'

// ── useProgress ───────────────────────────────────────────────────────────────
export function useProgress(courseId) {
  const { progress, getCourseProgress, isCourseComplete } = useAppStore()
  const courseProgress = progress[courseId] || { completed: [], notes: {} }
  return {
    completed:    courseProgress.completed,
    notes:        courseProgress.notes,
    percent:      getCourseProgress(courseId),
    isComplete:   isCourseComplete(courseId),
    isLessonDone: (lessonId) => courseProgress.completed.includes(lessonId),
  }
}

// ── useSearch ─────────────────────────────────────────────────────────────────
export function useSearch() {
  const { courses, searchQuery, filterCat, filterLevel, filterType } = useAppStore()

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const q = searchQuery.toLowerCase()
      const matchSearch = !q || c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some(t => t.includes(q)) ||
        c.instructor.toLowerCase().includes(q)
      const matchCat   = filterCat   === 'all' || c.category === filterCat
      const matchLevel = filterLevel === 'all' || c.level === filterLevel
      const matchType  = filterType  === 'all' || c.type === filterType
      return matchSearch && matchCat && matchLevel && matchType
    })
  }, [courses, searchQuery, filterCat, filterLevel, filterType])

  return filtered
}

// ── useDarkMode ───────────────────────────────────────────────────────────────
export function useDarkMode() {
  const { darkMode, toggleDark } = useAppStore()
  return { darkMode, toggleDark }
}

// ── useLocalStorage ───────────────────────────────────────────────────────────
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch { return initialValue }
  })

  const setStoredValue = useCallback((val) => {
    try {
      const valueToStore = val instanceof Function ? val(value) : val
      setValue(valueToStore)
      localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch {}
  }, [key, value])

  return [value, setStoredValue]
}

// ── useDebounce ───────────────────────────────────────────────────────────────
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

// ── useScrollTop ──────────────────────────────────────────────────────────────
export function useScrollTop(threshold = 300) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const handler = () => setShow(window.scrollY > threshold)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])
  return show
}

// ── useIntersection ───────────────────────────────────────────────────────────
export function useIntersection(ref, options = {}) {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() }
    }, { threshold: 0.1, ...options })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return isVisible
}
