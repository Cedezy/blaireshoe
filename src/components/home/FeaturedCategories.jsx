import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { categories } from '../../data/products'

export default function FeaturedCategories() {
  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Shop by Category
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`
              border-b border-gray-200 dark:border-gray-800
              ${i % 3 !== 2 ? 'lg:border-r' : ''}
              ${i % 2 !== 1 ? 'sm:border-r lg:border-r-0' : ''}
              ${i < 3 ? '' : ''}
            `}
          >
            <Link
              to={`/shop?category=${cat.id}`}
              className="group relative block overflow-hidden aspect-[4/3]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              {/* Subtle dark veil */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <p className="text-xs tracking-widest uppercase text-white/60 font-medium mb-1">
                    0{i + 1}
                  </p>
                  <h3 className="font-serif text-xl font-normal text-white leading-tight">
                    {cat.name}
                  </h3>
                </div>
                <span className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={18} className="text-white" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

    </section>
  )
}