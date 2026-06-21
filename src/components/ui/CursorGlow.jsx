import { useEffect, useRef } from 'react'

// Subtle cursor-follow radial glow — attaches to any relatively-positioned container.
// Respects prefers-reduced-motion and disables on touch devices.
export default function CursorGlow({ color = '99,102,241', size = 480, opacity = 0.06 }) {
  const ref = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (reduceMotion || isTouch) return

    const el = ref.current
    if (!el) return

    let raf
    const handleMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--x', `${e.clientX}px`)
        el.style.setProperty('--y', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{
        background: `radial-gradient(${size}px circle at var(--x, 50%) var(--y, 50%), rgba(${color},${opacity}), transparent 70%)`,
        transition: 'background 0.1s linear',
      }}
    />
  )
}
