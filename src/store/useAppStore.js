import { create } from 'zustand'
import { COURSES, ACHIEVEMENTS } from '../data/courses'

// ── LocalStorage helpers ──────────────────────────────────────────────────────
const LS = {
  get: (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } },
  set: (key, value)    => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} },
}

// ── Initial values from localStorage ─────────────────────────────────────────
const initProgress    = LS.get('sc_progress', {})      // { courseId: { completed: [lessonId], notes: {lessonId: str} } }
const initBookmarks   = LS.get('sc_bookmarks', [])     // [courseId]
const initEnrolled    = LS.get('sc_enrolled', [])      // [courseId]
const initRatings     = LS.get('sc_ratings', {})       // { courseId: 1-5 }
const initPoints      = LS.get('sc_points', 0)
const initBadges      = LS.get('sc_badges', [])
const initDark        = LS.get('sc_dark', false)
const initQuizScores  = LS.get('sc_quiz_scores', {})   // { courseId: score }
const initUser        = LS.get('sc_user', { name: 'Student', email: 'student@secretcoder.com', avatar: '👨‍💻', joinDate: new Date().toISOString() })

// ── Store ─────────────────────────────────────────────────────────────────────
export const useAppStore = create((set, get) => ({

  // ── Data ────────────────────────────────────────────────────────────────────
  courses:      COURSES,
  user:         initUser,

  // ── UI State ────────────────────────────────────────────────────────────────
  darkMode:     initDark,
  navOpen:      false,
  searchQuery:  '',
  filterCat:    'all',
  filterLevel:  'all',
  filterType:   'all',

  // ── Student Data ─────────────────────────────────────────────────────────────
  progress:     initProgress,    // { [courseId]: { completed: [lessonId], notes: {} } }
  bookmarks:    initBookmarks,
  enrolled:     initEnrolled,
  ratings:      initRatings,
  points:       initPoints,
  badges:       initBadges,
  quizScores:   initQuizScores,

  // ── Forms ────────────────────────────────────────────────────────────────────
  contactForm:  { name: '', email: '', subject: '', message: '' },
  loginForm:    { email: '', password: '' },
  signupForm:   { username: '', email: '', password: '' },

  // ── Actions ──────────────────────────────────────────────────────────────────

  // Dark mode
  toggleDark: () => set(s => {
    const next = !s.darkMode
    LS.set('sc_dark', next)
    document.documentElement.classList.toggle('dark', next)
    return { darkMode: next }
  }),

  // Nav
  setNavOpen: (v) => set({ navOpen: v }),
  toggleNav:  ()  => set(s => ({ navOpen: !s.navOpen })),

  // Search & filter
  setSearch:      (q) => set({ searchQuery: q }),
  setFilterCat:   (c) => set({ filterCat: c }),
  setFilterLevel: (l) => set({ filterLevel: l }),
  setFilterType:  (t) => set({ filterType: t }),
  resetFilters:   ()  => set({ searchQuery: '', filterCat: 'all', filterLevel: 'all', filterType: 'all' }),

  // Enroll
  enrollCourse: (id) => set(s => {
    if (s.enrolled.includes(id)) return {}
    const next = [...s.enrolled, id]
    LS.set('sc_enrolled', next)
    // init progress entry
    const prog = { ...s.progress }
    if (!prog[id]) prog[id] = { completed: [], notes: {} }
    LS.set('sc_progress', prog)
    return { enrolled: next, progress: prog }
  }),

  // Bookmark
  toggleBookmark: (id) => set(s => {
    const next = s.bookmarks.includes(id)
      ? s.bookmarks.filter(b => b !== id)
      : [...s.bookmarks, id]
    LS.set('sc_bookmarks', next)
    // check bookmark badge
    if (next.length >= 5) get().earnBadge('bookmark_5')
    return { bookmarks: next }
  }),

  // Complete lesson
  completeLesson: (courseId, lessonId) => set(s => {
    const prog = { ...s.progress }
    if (!prog[courseId]) prog[courseId] = { completed: [], notes: {} }
    if (prog[courseId].completed.includes(lessonId)) return {}

    prog[courseId] = { ...prog[courseId], completed: [...prog[courseId].completed, lessonId] }
    LS.set('sc_progress', prog)

    const course = COURSES.find(c => c.id === courseId)
    const lessonPoints = 15
    const totalCompleted = Object.values(prog).reduce((a, c) => a + c.completed.length, 0)

    // earn badges
    if (totalCompleted === 1) get().earnBadge('first_lesson')
    if (course && prog[courseId].completed.length === course.lessons_data.length) {
      get().earnBadge('first_course')
      get().addPoints(course.points)
    } else {
      get().addPoints(lessonPoints)
    }

    return { progress: prog }
  }),

  // Save note
  saveNote: (courseId, lessonId, note) => set(s => {
    const prog = { ...s.progress }
    if (!prog[courseId]) prog[courseId] = { completed: [], notes: {} }
    prog[courseId] = { ...prog[courseId], notes: { ...prog[courseId].notes, [lessonId]: note } }
    LS.set('sc_progress', prog)
    return { progress: prog }
  }),

  // Rate course
  rateCourse: (courseId, rating) => set(s => {
    const next = { ...s.ratings, [courseId]: rating }
    LS.set('sc_ratings', next)
    return { ratings: next }
  }),

  // Save quiz score
  saveQuizScore: (courseId, score, total) => set(s => {
    const pct = Math.round((score / total) * 100)
    const prev = s.quizScores[courseId] || 0
    const next = { ...s.quizScores, [courseId]: Math.max(prev, pct) }
    LS.set('sc_quiz_scores', next)
    if (pct === 100) get().earnBadge('quiz_master')
    get().addPoints(pct >= 80 ? 50 : pct >= 60 ? 30 : 10)
    return { quizScores: next }
  }),

  // Points
  addPoints: (pts) => set(s => {
    const next = s.points + pts
    LS.set('sc_points', next)
    return { points: next }
  }),

  // Badges
  earnBadge: (id) => set(s => {
    if (s.badges.includes(id)) return {}
    const next = [...s.badges, id]
    LS.set('sc_badges', next)
    return { badges: next }
  }),

  // Computed helpers
  getCourseProgress: (courseId) => {
    const s = get()
    const course = COURSES.find(c => c.id === courseId)
    if (!course) return 0
    const done = s.progress[courseId]?.completed?.length || 0
    return Math.round((done / course.lessons_data.length) * 100)
  },
  isEnrolled:    (id) => get().enrolled.includes(id),
  isBookmarked:  (id) => get().bookmarks.includes(id),
  isCourseComplete: (courseId) => {
    const s = get()
    const course = COURSES.find(c => c.id === courseId)
    if (!course) return false
    return (s.progress[courseId]?.completed?.length || 0) >= course.lessons_data.length
  },
  getLesson: (courseId, lessonId) => {
    const course = COURSES.find(c => c.id === courseId)
    return course?.lessons_data.find(l => l.id === lessonId) || null
  },
  getEarnedAchievements: () => {
    const s = get()
    return ACHIEVEMENTS.map(a => ({ ...a, earned: s.badges.includes(a.id) }))
  },

  // Forms
  setContactForm:  (f, v) => set(s => ({ contactForm: { ...s.contactForm, [f]: v } })),
  setLoginForm:    (f, v) => set(s => ({ loginForm: { ...s.loginForm, [f]: v } })),
  setSignupForm:   (f, v) => set(s => ({ signupForm: { ...s.signupForm, [f]: v } })),
  resetContact:    ()     => set({ contactForm: { name:'', email:'', subject:'', message:'' } }),

  // Update user
  updateUser: (updates) => set(s => {
    const next = { ...s.user, ...updates }
    LS.set('sc_user', next)
    return { user: next }
  }),
}))

// Initialize dark mode on load
const { darkMode } = useAppStore.getState()
if (darkMode) document.documentElement.classList.add('dark')
