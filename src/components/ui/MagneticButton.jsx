import { useRef, useState, useMemo } from 'react'
import { motion } from 'framer-motion'

// Magnetic hover button — pulls slightly toward cursor on hover, snaps back on leave
export default function MagneticButton({ children, className = '', strength = 0.25, as = 'button', ...props }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const MotionComp = useMemo(() => (typeof as === 'string' ? motion[as] : motion(as)), [as])

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * strength
    const y = (e.clientY - rect.top - rect.height / 2) * strength
    setPos({ x, y })
  }
  const handleLeave = () => setPos({ x: 0, y: 0 })

  return (
    <MotionComp
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.2 }}
      className={className}
      {...props}
    >
      {children}
    </MotionComp>
  )
}
