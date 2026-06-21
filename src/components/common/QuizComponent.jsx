import { useState } from 'react'
import { CheckCircle, XCircle, Trophy, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'
import toast from 'react-hot-toast'

export default function QuizComponent({ quiz = [], courseId }) {
  const { saveQuizScore } = useAppStore()
  const [current,   setCurrent]   = useState(0)
  const [selected,  setSelected]  = useState(null)
  const [answers,   setAnswers]   = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [finished,  setFinished]  = useState(false)

  if (!quiz.length) return (
    <div className="text-center py-8 text-slate-400">
      <p className="text-sm">No quiz available yet.</p>
    </div>
  )

  const q     = quiz[current]
  const score = answers.filter((a, i) => a === quiz[i].answer).length

  const handleSelect = (idx) => { if (!submitted) setSelected(idx) }

  const handleSubmit = () => {
    if (selected === null) return
    setSubmitted(true)
  }

  const handleNext = () => {
    const newAnswers = [...answers, selected]
    if (current < quiz.length - 1) {
      setAnswers(newAnswers)
      setCurrent(c => c + 1)
      setSelected(null)
      setSubmitted(false)
    } else {
      const finalScore = newAnswers.filter((a, i) => a === quiz[i].answer).length
      const pct = Math.round((finalScore / quiz.length) * 100)
      saveQuizScore(courseId, pct)
      setAnswers(newAnswers)
      setFinished(true)
      if (pct >= 80) toast.success(`Great score: ${pct}%! +50 pts`)
      else toast(`Score: ${pct}%. Keep it up!`, { icon: '📊' })
    }
  }

  const handleRestart = () => {
    setCurrent(0); setSelected(null); setAnswers([]); setSubmitted(false); setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / quiz.length) * 100)
    const good = pct >= 80
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 ${good ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20'}`}>
          <Trophy size={28} className={good ? 'text-emerald-500' : 'text-amber-500'} />
        </div>
        <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-1">{pct}%</h3>
        <p className={`text-sm mb-1 ${good ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
          {good ? 'Excellent work! +50 pts earned' : 'Good effort! Keep learning'}
        </p>
        <p className="text-xs text-slate-400 mb-5">{score} / {quiz.length} correct</p>
        <button onClick={handleRestart} className="btn btn-secondary btn-sm gap-2">
          <RotateCcw size={13} /> Retake Quiz
        </button>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Question {current + 1} of {quiz.length}</span>
        <span>{Math.round(((current) / quiz.length) * 100)}% complete</span>
      </div>
      <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full">
        <motion.div
          className="h-full bg-indigo-500 rounded-full"
          animate={{ width: `${(current / quiz.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -15 }}
          transition={{ duration: 0.2 }}
        >
          <p className="font-medium text-[14px] text-slate-800 dark:text-slate-100 mb-4">{q.question}</p>

          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isSelected = selected === i
              const isCorrect  = submitted && i === q.answer
              const isWrong    = submitted && isSelected && i !== q.answer
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={submitted}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-[13px] transition-all flex items-center gap-3 ${
                    isCorrect ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300' :
                    isWrong   ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400' :
                    isSelected ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300' :
                    'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/10'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-[10px] font-bold ${
                    isCorrect ? 'border-emerald-400 bg-emerald-400 text-white' :
                    isWrong   ? 'border-red-400 bg-red-400 text-white' :
                    isSelected ? 'border-indigo-500 bg-indigo-500 text-white' :
                    'border-slate-300 dark:border-slate-600'
                  }`}>
                    {isCorrect ? <CheckCircle size={10} /> : isWrong ? <XCircle size={10} /> : String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-[12px] mt-3 px-3 py-2 rounded-lg ${selected === q.answer ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300' : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300'}`}
            >
              {selected === q.answer ? '✓ Correct! ' : `✗ The answer is: "${q.options[q.answer]}". `}
              {q.explanation}
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-2.5 pt-2">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className="btn btn-primary btn-sm"
          >
            Submit Answer
          </button>
        ) : (
          <button onClick={handleNext} className="btn btn-primary btn-sm">
            {current < quiz.length - 1 ? 'Next Question →' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  )
}
