import { Star } from 'lucide-react'
import { categories, brands } from '../../data/products'

const sizes = [6, 7, 8, 9, 10, 11, 12, 13]
const colors = ['Black', 'White', 'Red', 'Blue', 'Grey', 'Navy', 'Purple', 'Multi']
const priceRanges = [
  { label: 'Under $75', min: 0, max: 75 },
  { label: '$75 - $125', min: 75, max: 125 },
  { label: '$125 - $175', min: 125, max: 175 },
  { label: 'Over $175', min: 175, max: 999 },
]

export default function ProductFilters({ filters, setFilters, mobile = false, onClose }) {
  const update = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const toggleArray = (key, value) => {
    setFilters((prev) => {
      const arr = prev[key]
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
      return { ...prev, [key]: next }
    })
  }

  const clearAll = () => {
    setFilters({
      category: '',
      search: '',
      brands: [],
      sizes: [],
      priceRange: null,
      colors: [],
      minRating: 0,
    })
  }

  const content = (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-secondary dark:text-white">Filters</h3>
        <button onClick={clearAll} className="text-sm text-primary hover:underline">
          Clear All
        </button>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Categories</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="category"
              checked={filters.category === ''}
              onChange={() => update('category', '')}
              className="accent-primary"
            />
            All
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.id}
                onChange={() => update('category', cat.id)}
                className="accent-primary"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Brand</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleArray('brands', brand)}
                className="accent-primary"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleArray('sizes', size)}
              className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                filters.sizes.includes(size)
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-200 hover:border-primary dark:border-slate-600'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <label key={range.label} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="price"
                checked={filters.priceRange?.label === range.label}
                onChange={() => update('priceRange', range)}
                className="accent-primary"
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Color</h4>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => toggleArray('colors', color)}
              className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                filters.colors.includes(color)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-gray-200 hover:border-primary dark:border-slate-600'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-secondary dark:text-white">Ratings</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => update('minRating', rating)}
                className="accent-primary"
              />
              <div className="flex items-center gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
                <span className="ml-1 text-gray-400">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {mobile && (
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-primary py-3 font-semibold text-white"
        >
          Apply Filters
        </button>
      )}
    </div>
  )

  if (mobile) return content

  return (
    <aside className="sticky top-24 hidden w-64 shrink-0 rounded-2xl bg-white p-6 shadow-sm lg:block dark:bg-slate-800">
      {content}
    </aside>
  )
}
