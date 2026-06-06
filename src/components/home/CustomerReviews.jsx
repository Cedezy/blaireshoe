import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StarRating from '../ui/StarRating'
import { testimonials } from '../../data/products'

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Customer Reviews
        </span>
      </div>

      <div className="grid lg:grid-cols-2">

        {/* Left — static counter + nav */}
        <div className="flex flex-col justify-between px-10 py-14 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-800">
          <div>
            <p className="font-serif text-6xl font-normal text-gray-900 dark:text-white leading-none">
              {String(current + 1).padStart(2, '0')}
              <span className="text-gray-300 dark:text-gray-700">/{String(testimonials.length).padStart(2, '0')}</span>
            </p>
            <p className="mt-3 text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
              Reviews
            </p>
          </div>

          {/* Avatar strip */}
          <div className="flex items-center gap-3 mt-10">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full overflow-hidden ${
                  i === current
                    ? 'w-10 h-10 ring-1 ring-gray-900 dark:ring-white ring-offset-2'
                    : 'w-8 h-8 opacity-40 hover:opacity-70'
                }`}
              >
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-3 mt-8">
            <button
              onClick={prev}
              className="p-2 border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="p-2 border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Right — review content */}
        <div className="px-10 py-14 flex flex-col justify-center min-h-72">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <StarRating rating={testimonials[current].rating} size={13} />

              <p className="font-serif text-2xl font-normal leading-snug text-gray-900 dark:text-white mt-5 mb-8 italic">
                "{testimonials[current].text}"
              </p>

              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {testimonials[current].name}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-light mt-0.5">
                  Verified purchase
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}