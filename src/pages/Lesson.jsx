import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, CheckCircle, BookOpen, FileText, HelpCircle, Award, Lock, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import VideoPlayer from '../components/common/VideoPlayer'
import QuizComponent from '../components/common/QuizComponent'
import CertificateComponent from '../components/gamification/CertificateComponent'
import ProgressBar from '../components/common/ProgressBar'
import { COURSES } from '../data/courses'
import toast from 'react-hot-toast'

const LESSON_TABS = [
  { id: 'video', label: 'Video', icon: <BookOpen size={13} /> },
  { id: 'notes', label: 'Notes', icon: <FileText size={13} /> },
  { id: 'quiz',  label: 'Quiz',  icon: <HelpCircle size={13} /> },
  { id: 'cert',  label: 'Certificate', icon: <Award size={13} /> },
]

export default function Lesson() {
  const { courseId, lessonId } = useParams()
  const { isEnrolled, completeLesson, saveNote, progress, getCourseProgress, isCourseComplete } = useAppStore()

  const course      = COURSES.find(c => c.id === parseInt(courseId))
  const lessonIdx   = parseInt(lessonId) - 1
  const lesson      = course?.lessons_data[lessonIdx]
  const enrolled    = isEnrolled(parseInt(courseId))
  const courseProgress = getCourseProgress(parseInt(courseId))
  const completed   = progress[parseInt(courseId)]?.completed || []
  const notes       = progress[parseInt(courseId)]?.notes || {}
  const myNote      = notes[parseInt(lessonId)] || ''
  const isComplete  = isCourseComplete(parseInt(courseId))

  const [activeTab,   setActiveTab]   = useState('video')
  const [noteText,    setNoteText]    = useState(myNote)
  const [noteSaved,   setNoteSaved]   = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!course || !lesson) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center">
      <div className="text-4xl">😕</div>
      <p className="text-slate-500">Lesson not found.</p>
      <Link to="/courses" className="btn btn-primary btn-sm">Browse Courses</Link>
    </div>
  )

  if (!enrolled && !lesson.free) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
        <Lock size={28} className="text-slate-400" />
      </div>
      <div>
        <h2 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Lesson Locked</h2>
        <p className="text-sm text-slate-400">Enroll in this course to access all lessons.</p>
      </div>
      <Link to={`/courses/${courseId}`} className="btn btn-primary btn-sm">View Course</Link>
    </div>
  )

  const handleComplete = () => {
    completeLesson(parseInt(courseId), parseInt(lessonId))
    toast.success('Lesson complete! +15 pts')
  }

  const handleSaveNote = () => {
    saveNote(parseInt(courseId), parseInt(lessonId), noteText)
    setNoteSaved(true)
    setTimeout(() => setNoteSaved(false), 2000)
    toast.success('Note saved!')
  }

  const prevLesson  = lessonIdx > 0 ? course.lessons_data[lessonIdx - 1] : null
  const nextLesson  = lessonIdx < course.lessons_data.length - 1 ? course.lessons_data[lessonIdx + 1] : null
  const isLessonDone = completed.includes(parseInt(lessonId))

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
      {/* Top bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-2.5 flex items-center gap-3 sticky top-14 z-30">
        <Link to={`/courses/${courseId}`} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
          <ChevronLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-slate-400 truncate">{course.title}</div>
          <div className="font-medium text-[13px] text-slate-800 dark:text-slate-100 truncate">{lesson.title}</div>
        </div>
        <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
          <span className="text-[11px] text-slate-400">{courseProgress}%</span>
          <div className="w-20"><ProgressBar value={courseProgress} size="sm" /></div>
        </div>
        <button onClick={() => setSidebarOpen(o => !o)} className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
          {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-5">
            <VideoPlayer lesson={lesson} isCompleted={isLessonDone} isLocked={false} onComplete={handleComplete} />

            {/* Sub-tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto no-scrollbar">
              {LESSON_TABS.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'text-indigo-600 dark:text-indigo-400 border-indigo-500'
                      : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >{tab.icon} {tab.label}</button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                {activeTab === 'video' && (
                  <div className="card p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-1">{lesson.title}</h2>
                        <p className="text-[12px] text-slate-400">Lesson {lessonIdx + 1} of {course.lessons_data.length} · {lesson.duration}</p>
                      </div>
                      {isLessonDone ? (
                        <span className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0">
                          <CheckCircle size={11} /> Completed
                        </span>
                      ) : (
                        <button onClick={handleComplete} className="btn btn-primary btn-sm gap-1.5 flex-shrink-0">
                          <CheckCircle size={12} /> Mark Done
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div className="card p-5 space-y-3">
                    <h3 className="font-semibold text-[14px] text-slate-900 dark:text-white">My Notes</h3>
                    <p className="text-[12px] text-slate-400">Personal notes for this lesson — saved locally.</p>
                    <textarea
                      className="input resize-none min-h-[200px] text-[13px]"
                      placeholder="Key concepts, questions, insights..."
                      value={noteText}
                      onChange={e => setNoteText(e.target.value)}
                    />
                    <button onClick={handleSaveNote} className={`btn btn-sm gap-2 ${noteSaved ? 'bg-emerald-500 text-white' : 'btn-primary'}`}>
                      {noteSaved ? '✓ Saved' : 'Save Notes'}
                    </button>
                  </div>
                )}

                {activeTab === 'quiz' && (
                  <div className="card p-5">
                    <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-1">Course Quiz</h3>
                    <p className="text-[12px] text-slate-400 mb-5">Test your knowledge and earn bonus points.</p>
                    <QuizComponent quiz={course.quiz} courseId={course.id} />
                  </div>
                )}

                {activeTab === 'cert' && (
                  <div className="card p-5">
                    <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-4">Certificate</h3>
                    <CertificateComponent course={course} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav */}
            <div className="flex items-center justify-between gap-3 pt-2">
              {prevLesson ? (
                <Link to={`/lesson/${courseId}/${lessonIdx}`} className="btn btn-secondary btn-sm gap-1.5">
                  <ChevronLeft size={14} /> Prev
                </Link>
              ) : <div />}
              {nextLesson ? (
                <Link to={`/lesson/${courseId}/${lessonIdx + 2}`} className="btn btn-primary btn-sm gap-1.5">
                  Next <ChevronRight size={14} />
                </Link>
              ) : isComplete ? (
                <Link to={`/certificate/${courseId}`} className="btn btn-accent btn-sm gap-1.5">
                  🏆 Get Certificate
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {(sidebarOpen || true) && (
            <div className={`${sidebarOpen ? 'fixed inset-0 z-40 lg:relative lg:inset-auto' : 'hidden lg:flex'} lg:flex-col w-72 xl:w-80 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 overflow-y-auto flex-shrink-0`}>
              {sidebarOpen && <div className="fixed inset-0 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}
              <div className="relative w-72 xl:w-80 h-full ml-auto bg-white dark:bg-slate-900 overflow-y-auto">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="font-medium text-[13px] text-slate-900 dark:text-white mb-2">Course Content</div>
                  <div className="text-[11px] text-slate-400 mb-2">{completed.length} / {course.lessons_data.length} lessons</div>
                  <ProgressBar value={courseProgress} showLabel size="sm" />
                </div>
                <div className="divide-y divide-slate-50 dark:divide-slate-800/60">
                  {course.lessons_data.map((l, i) => {
                    const done    = completed.includes(l.id)
                    const current = i === lessonIdx
                    const locked  = !l.free && !enrolled
                    return (
                      <Link
                        key={l.id}
                        to={locked ? '#' : `/lesson/${courseId}/${i + 1}`}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 p-3 transition-all ${
                          current  ? 'bg-indigo-50 dark:bg-indigo-900/15 border-l-2 border-indigo-500' :
                          locked   ? 'opacity-40 cursor-not-allowed' :
                          'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 text-[11px] font-bold ${
                          done    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500' :
                          current ? 'bg-indigo-500 text-white' :
                          'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          {done ? <CheckCircle size={11} /> : locked ? <Lock size={10} /> : i + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className={`text-[12px] font-medium truncate ${current ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-200'}`}>
                            {l.title}
                          </div>
                          <div className="text-[11px] text-slate-400">{l.duration}</div>
                        </div>
                        {l.free && !enrolled && <span className="text-[10px] badge-free">Free</span>}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
