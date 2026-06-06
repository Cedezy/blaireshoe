import { Star } from 'lucide-react'

export default function StarRating({ rating, size = 14, showValue = false }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.round(rating)
              ? 'fill-accent text-accent'
              : 'fill-gray-200 text-gray-200 dark:fill-slate-600 dark:text-slate-600'
          }
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm text-gray-500 dark:text-slate-400">({rating})</span>
      )}
    </div>
  )
}
