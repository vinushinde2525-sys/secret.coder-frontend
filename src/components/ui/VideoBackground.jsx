import { useEffect, useRef, useState } from 'react'

// Fullscreen looping video background with gradient tint overlay.
// - autoplay/muted/loop/playsInline, object-fit cover
// - pauses when scrolled far out of view (perf) via IntersectionObserver
// - respects prefers-reduced-motion (shows static poster-like first frame, no autoplay)
// - tint: 'indigo' | 'violet' | 'cyan' | 'amber' — controls gradient overlay color per page
const TINTS = {
  indigo: 'from-slate-950/95 via-indigo-950/70 to-slate-950',
  violet: 'from-slate-950/95 via-violet-950/65 to-slate-950',
  cyan:   'from-slate-950/95 via-cyan-950/60 to-slate-950',
  amber:  'from-slate-950/95 via-amber-950/50 to-slate-950',
}

export default function VideoBackground({ src = '/video/space-bg.mp4', tint = 'indigo', className = '' }) {
  const videoRef = useRef(null)
  const wrapRef  = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const video = videoRef.current
    const wrap  = wrapRef.current
    if (!video || !wrap) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.05 }
    )
    io.observe(wrap)
    return () => io.disconnect()
  }, [reduceMotion])

  return (
    <div ref={wrapRef} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {!reduceMotion && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {/* Gradient tint overlay so text stays readable */}
      <div className={`absolute inset-0 bg-gradient-to-b ${TINTS[tint] || TINTS.indigo}`} />
    </div>
  )
}
