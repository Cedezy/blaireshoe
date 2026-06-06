import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="font-sans border-b border-gray-200 dark:border-gray-800">

      {/* Top bar */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          New Collection 2026
        </span>
      </div>

      <div className="grid lg:grid-cols-2 min-h-[560px]">

        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-10 py-16 border-r border-gray-200 dark:border-gray-800"
        >
          <h1 className="font-serif text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-gray-900 dark:text-white mb-6 max-w-sm">
            Step into your{' '}
            <em className="italic text-gray-400 dark:text-gray-500">perfect style.</em>
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-xs mb-10">
            Premium sneakers and footwear for every occasion — curated, authenticated, delivered.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-6 py-3 rounded-none transition hover:opacity-80 active:scale-95"
            >
              Shop now
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/shop"
              className="text-sm font-medium text-gray-400 dark:text-gray-500 underline underline-offset-4 hover:text-gray-900 dark:hover:text-white transition"
            >
              Explore collection
            </Link>
          </div>
        </motion.div>

        {/* Right — image with floating cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative overflow-hidden bg-gray-50 dark:bg-gray-900"
        >
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&h=700&fit=crop"
            alt="Premium Sneaker"
            className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
          />

          {/* Top-left card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-6 top-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-3"
          >
            <p className="text-xs text-gray-400 dark:text-gray-500 font-light mb-0.5">Top rated</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white font-serif">Nike Air Max</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-light">$129.99</p>
          </motion.div>

          {/* Bottom-right card */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute right-6 bottom-10 bg-gray-900 dark:bg-white px-4 py-3"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400 font-light mb-0.5">Limited edition</p>
            <p className="text-sm font-medium text-white dark:text-gray-900 font-serif">Jordan Retro</p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}