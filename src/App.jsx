import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { BackToTop, PageLoader } from './components/common/index.jsx'
import CursorGlow from './components/ui/CursorGlow'

// Lazy-loaded pages
const Home           = lazy(() => import('./pages/Home'))
const Courses        = lazy(() => import('./pages/Courses'))
const CourseDetail   = lazy(() => import('./pages/CourseDetail'))
const Lesson         = lazy(() => import('./pages/Lesson'))
const Dashboard      = lazy(() => import('./pages/Dashboard'))
const Leaderboard    = lazy(() => import('./pages/Leaderboard'))
const Achievements   = lazy(() => import('./pages/Achievements'))
const Profile        = lazy(() => import('./pages/Profile'))
const Certificate    = lazy(() => import('./pages/Certificate'))
const About          = lazy(() => import('./pages/About').then(m => ({ default: m.About })))
const Contact        = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.Contact })))
const Login          = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.Login })))
const Signup         = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.Signup })))
const ForgotPassword = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.ForgotPassword })))
const Testimonial    = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.Testimonial })))
const Instructor     = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.Instructor })))
const NotFound       = lazy(() => import('./pages/NotFound'))

export default function App() {
  const { pathname } = useLocation()
  const isLesson = pathname.startsWith('/lesson/')
  const knownPaths = [
    '/', '/courses', '/dashboard', '/leaderboard', '/achievements', '/profile',
    '/about', '/contact', '/login', '/signup', '/forgot-password', '/testimonial', '/instructor',
  ]
  const is404 = !knownPaths.includes(pathname) &&
    !pathname.startsWith('/courses/') &&
    !pathname.startsWith('/lesson/') &&
    !pathname.startsWith('/certificate/')
  const hideFooter = isLesson || is404

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0f1e] transition-colors">
      <CursorGlow />
      <Navbar />
      <main className="page-enter">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={pathname} key={pathname}>
              <Route path="/"                           element={<Home />} />
              <Route path="/courses"                    element={<Courses />} />
              <Route path="/courses/:id"                element={<CourseDetail />} />
              <Route path="/lesson/:courseId/:lessonId" element={<Lesson />} />
              <Route path="/dashboard"                  element={<Dashboard />} />
              <Route path="/leaderboard"                element={<Leaderboard />} />
              <Route path="/achievements"               element={<Achievements />} />
              <Route path="/profile"                    element={<Profile />} />
              <Route path="/certificate/:courseId"      element={<Certificate />} />
              <Route path="/about"                      element={<About />} />
              <Route path="/contact"                    element={<Contact />} />
              <Route path="/login"                      element={<Login />} />
              <Route path="/signup"                     element={<Signup />} />
              <Route path="/forgot-password"            element={<ForgotPassword />} />
              <Route path="/testimonial"                element={<Testimonial />} />
              <Route path="/instructor"                 element={<Instructor />} />
              <Route path="*"                           element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      {!hideFooter && <Footer />}
      <BackToTop />
    </div>
  )
}
