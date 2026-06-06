import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../ui/ProductCard'
import { products } from '../../data/products'

const featured = products.slice(0, 8)

export default function FeaturedProducts() {
  return (
    <section className="bg-white py-16 dark:bg-slate-800/50 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="mb-3 text-3xl font-extrabold text-secondary dark:text-white">
              Featured Products
            </h2>
            <p className="text-gray-500 dark:text-slate-400">
              Handpicked favorites from our collection
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden text-sm font-semibold text-text-dark transition hover:underline sm:block"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
