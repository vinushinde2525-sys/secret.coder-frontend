import { useState } from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ courseId, initialRating = 0, onRate, readOnly = false, size = 16 }) {
  const [hover, setHover]   = useState(0)
  const [rating, setRating] = useState(initialRating)

  const handleClick = (val) => {
    if (readOnly) return
    setRating(val)
    onRate?.(val)
  }

  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <button
          key={i}
          onClick={() => handleClick(i)}
          onMouseEnter={() => !readOnly && setHover(i)}
          onMouseLeave={() => !readOnly && setHover(0)}
          disabled={readOnly}
          className={`star transition-all ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
        >
          <Star
            size={size}
            className={`transition-colors ${
              i <= (hover || rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-300 dark:text-slate-600'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
