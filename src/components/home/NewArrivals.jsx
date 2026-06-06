import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StarRating from '../ui/StarRating'
import { newArrivals } from '../../data/products'

export default function NewArrivals() {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction * 300, behavior: 'smooth' })
    }
  }

  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center justify-between px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
          <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
            New Arrivals
          </span>
        </div>

        {/* Scroll controls */}
        <div className="flex gap-1">
          <button
            onClick={() => scroll(-1)}
            className="p-2 border border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition"
            aria-label="Scroll left"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll(1)}
            className="p-2 border border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition"
            aria-label="Scroll right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Scrollable row */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {newArrivals.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group shrink-0 w-64 border-r border-gray-200 dark:border-gray-800 flex flex-col"
          >
            <Link to={`/product/${product.id}`} className="block">

              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <span className="absolute left-3 top-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-medium tracking-widest uppercase px-2 py-1">
                  New
                </span>
              </div>

              {/* Info */}
              <div className="px-4 pt-3 pb-4">
                <p className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-1">
                  {product.brand}
                </p>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition-colors">
                  {product.name}
                </h3>
                <StarRating rating={product.rating} size={12} />
                <p className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

    </section>
  )
}