import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function EmptyState({ title, description, actionLabel, actionLink }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-6 rounded-full bg-primary/10 p-6">
        <ShoppingBag size={48} className="text-text-dark" />
      </div>
      <h3 className="mb-2 text-xl font-bold text-secondary dark:text-white">{title}</h3>
      <p className="mb-6 max-w-md text-gray-500 dark:text-slate-400">{description}</p>
      {actionLink && (
        <Link
          to={actionLink}
          className="rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
