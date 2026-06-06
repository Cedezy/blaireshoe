import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from '../components/ui/ProductCard'
import ProductFilters from '../components/shop/ProductFilters'
import EmptyState from '../components/ui/EmptyState'
import { ProductCardSkeleton } from '../components/ui/LoadingSkeleton'
import { products } from '../data/products'

const defaultFilters = {
  category: '',
  search: '',
  brands: [],
  sizes: [],
  priceRange: null,
  colors: [],
  minRating: 0,
}

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState(defaultFilters)
  const [loading, setLoading] = useState(true)
  const [mobileFilters, setMobileFilters] = useState(false)
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    const category = searchParams.get('category') || ''
    const search = searchParams.get('search') || ''
    setFilters((prev) => ({ ...prev, category, search }))
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [searchParams])

  const filtered = useMemo(() => {
    let result = [...products]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      )
    }
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category)
    }
    if (filters.brands.length) {
      result = result.filter((p) => filters.brands.includes(p.brand))
    }
    if (filters.sizes.length) {
      result = result.filter((p) => filters.sizes.some((s) => p.sizes.includes(s)))
    }
    if (filters.priceRange) {
      result = result.filter(
        (p) => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
      )
    }
    if (filters.colors.length) {
      result = result.filter((p) => filters.colors.includes(p.color))
    }
    if (filters.minRating) {
      result = result.filter((p) => p.rating >= filters.minRating)
    }

    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return result
  }, [filters, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      

      <div className="flex gap-8">
        <ProductFilters filters={filters} setFilters={setFilters} />

        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between gap-4">
            <button
              onClick={() => setMobileFilters(true)}
              className="flex items-center gap-2 border border-gray-200 px-4 py-2.5 text-sm font-medium lg:hidden dark:border-slate-600"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ml-auto rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters or search terms to find what you're looking for."
              actionLabel="View All Products"
              actionLink="/shop"
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilters(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-6 lg:hidden dark:bg-slate-900"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">Filters</h3>
                <button onClick={() => setMobileFilters(false)}>
                  <X size={22} />
                </button>
              </div>
              <ProductFilters
                filters={filters}
                setFilters={setFilters}
                mobile
                onClose={() => setMobileFilters(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
