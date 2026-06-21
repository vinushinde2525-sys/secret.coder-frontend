import { motion } from 'framer-motion'

// Masked word-by-word text reveal — used for premium headings
export default function TextReveal({ text, className = '', delay = 0, as: Comp = 'span' }) {
  const words = text.split(' ')
  return (
    <Comp className={className} style={{ display: 'inline-block' }}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.55, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}{i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Comp>
  )
}
