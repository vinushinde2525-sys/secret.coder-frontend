import { useState } from 'react'
import { Play, CheckCircle, Lock } from 'lucide-react'

export default function VideoPlayer({ lesson, isCompleted, isLocked, onComplete }) {
  const [playing, setPlaying] = useState(false)

  const wrapperClass = "relative w-full rounded-xl overflow-hidden bg-slate-900"
  const aspectStyle  = { paddingBottom: '56.25%', position: 'relative' }

  if (isLocked) return (
    <div className={wrapperClass} style={aspectStyle}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
          <Lock size={22} className="text-slate-500" />
        </div>
        <p className="text-slate-300 text-sm font-medium">Enroll to unlock this lesson</p>
      </div>
    </div>
  )

  if (!playing) return (
    <div className={`${wrapperClass} cursor-pointer group`} style={aspectStyle} onClick={() => setPlaying(true)}>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex flex-col items-center justify-center gap-4">
        
          <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:bg-indigo-500 transition-all duration-200">
            <Play size={24} className="text-white ml-1" fill="white" />
          </div>
        
        <div className="text-center px-6">
          <p className="text-white font-semibold text-[15px]">{lesson?.title}</p>
          <p className="text-slate-400 text-[12px] mt-1">{lesson?.duration} · Click to play</p>
        </div>
      </div>
      {isCompleted && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-emerald-600/90 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
          <CheckCircle size={11} /> Completed
        </div>
      )}
    </div>
  )

  return (
    <div className={wrapperClass} style={aspectStyle}>
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube.com/embed/${lesson?.videoId}?autoplay=1&rel=0&modestbranding=1`}
        title={lesson?.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      {!isCompleted && onComplete && (
        <button
          onClick={onComplete}
          className="absolute bottom-4 right-4 btn btn-primary btn-sm gap-1.5 bg-emerald-600 hover:bg-emerald-700 shadow-lg"
        >
          <CheckCircle size={13} /> Mark Done
        </button>
      )}
    </div>
  )
}
