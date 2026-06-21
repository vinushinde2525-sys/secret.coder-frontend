import { Download, Share2, Award, BookOpen } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { formatDate } from '../../utils/helpers'

export default function CertificateComponent({ course }) {
  const { user, isCourseComplete } = useAppStore()
  const complete  = isCourseComplete(course.id)
  const issueDate = formatDate(new Date().toISOString())

  if (!complete) return (
    <div className="text-center py-12">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mx-auto mb-4">
        <Award size={28} className="text-indigo-400" />
      </div>
      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Certificate Locked</h3>
      <p className="text-sm text-slate-400">Complete all lessons to unlock your certificate.</p>
    </div>
  )

  return (
    <div>
      <div id="certificate"
        className="relative bg-white p-10 mx-auto max-w-2xl rounded-2xl shadow-xl overflow-hidden print:shadow-none"
        style={{ border: '6px solid', borderImage: 'linear-gradient(135deg,#6366f1,#8b5cf6,#f59e0b) 1' }}
      >
        {/* Watermark */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
          <Award size={280} className="text-slate-900" />
        </div>

        {/* Corner accents */}
        <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-indigo-400 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-violet-400 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-amber-400 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-indigo-400 rounded-br-lg" />

        <div className="text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <BookOpen size={13} className="text-white" />
            </div>
            <span className="font-bold text-[15px] text-slate-900">Secret<span className="text-indigo-500">Coder</span></span>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-400 mb-3">Certificate of Completion</p>
          <p className="text-slate-500 text-sm mb-2">This is to certify that</p>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3" style={{ letterSpacing: '-0.03em' }}>
            {user.name}
          </h1>
          <p className="text-slate-500 text-sm mb-2">has successfully completed</p>
          <h2 className="text-2xl font-bold text-indigo-600 mb-6">{course.title}</h2>

          <div className="flex justify-center gap-8 mb-6">
            {[
              { label: 'Duration', val: `${course.duration} Hours` },
              { label: 'Lessons', val: `${course.lessons_data.length}` },
              { label: 'Points', val: `${course.points} XP` },
            ].map(({ label, val }) => (
              <div key={label} className="text-center">
                <div className="text-base font-bold text-slate-800">{val}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-200" />
            <span className="text-xl">🏆</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-200" />
          </div>

          <div className="flex justify-between items-end">
            <div className="text-center">
              <div className="text-xl font-bold text-slate-700 mb-1 italic">{course.instructor}</div>
              <div className="w-28 h-px bg-slate-300 mb-1" />
              <div className="text-[10px] text-slate-400">Lead Instructor</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-700 mb-1">{issueDate}</div>
              <div className="w-28 h-px bg-slate-300 mb-1" />
              <div className="text-[10px] text-slate-400">Issue Date</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-5">
        <button onClick={() => window.print()} className="btn btn-primary btn-sm gap-2">
          <Download size={14} /> Download
        </button>
        <button onClick={() => navigator.share?.({ title: `${course.title} Certificate`, text: `I completed ${course.title} on SecretCoder!` })}
          className="btn btn-secondary btn-sm gap-2">
          <Share2 size={14} /> Share
        </button>
      </div>
    </div>
  )
}
