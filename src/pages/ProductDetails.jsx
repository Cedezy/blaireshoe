import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Zap, ChevronLeft, Minus, Plus } from 'lucide-react'
import StarRating from '../components/ui/StarRating'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [activeTab, setActiveTab] = useState('description')
  const [quantity, setQuantity] = useState(1)
  const [zoomed, setZoomed] = useState(false)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0])
      setSelectedColor(product.colors[0])
      setSelectedImage(0)
    }
  }, [product])

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">
          Back to Shop
        </Link>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity)
    addToast(`${product.name} added to cart!`)
  }

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 transition hover:text-primary"
      >
        <ChevronLeft size={16} />
        Back to Shop
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <div
            className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-slate-800"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
          >
            <motion.img
              src={product.images[selectedImage]}
              alt={product.name}
              className="h-full w-full object-cover"
              animate={{ scale: zoomed ? 1.15 : 1 }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                  selectedImage === i ? 'border-primary' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1 text-sm font-medium uppercase tracking-wide text-gray-400">
            {product.brand}
          </p>
          <h1 className="mb-3 text-3xl font-extrabold text-secondary dark:text-white">
            {product.name}
          </h1>
          <div className="mb-4 flex items-center gap-3">
            <StarRating rating={product.rating} size={16} showValue />
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>
          <div className="mb-6 flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {product.badge && (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-secondary dark:text-white">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                    selectedSize === size
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-200 hover:border-primary dark:border-slate-600'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-secondary dark:text-white">
              Select Color
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                    selectedColor === color
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 hover:border-primary dark:border-slate-600'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 flex items-center gap-4">
            <div className="flex items-center rounded-xl border border-gray-200 dark:border-slate-600">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 text-gray-500 hover:text-primary"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 text-gray-500 hover:text-primary"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <button
              onClick={() => {
                handleAddToCart()
                addToast('Proceeding to checkout...', 'info')
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3.5 font-semibold text-white transition hover:bg-gray-800 active:scale-95 dark:bg-slate-700"
            >
              <Zap size={18} />
              Buy Now
            </button>
            <button
              onClick={() => {
                toggleWishlist(product)
                addToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
              }}
              className={`rounded-xl border p-3.5 transition ${
                inWishlist
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-gray-200 hover:border-red-300 hover:text-red-500 dark:border-slate-600'
              }`}
            >
              <Heart size={20} className={inWishlist ? 'fill-red-500' : ''} />
            </button>
          </div>

          <div className="mt-10">
            <div className="mb-4 flex gap-1 border-b border-gray-200 dark:border-slate-700">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-semibold transition ${
                    activeTab === tab.id
                      ? 'border-b-2 border-primary text-primary'
                      : 'text-gray-500 hover:text-secondary dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              {activeTab === 'description' && <p>{product.description}</p>}
              {activeTab === 'specifications' && (
                <dl className="space-y-2">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between border-b border-gray-100 py-2 dark:border-slate-700">
                      <dt className="font-medium">{key}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {activeTab === 'reviews' && (
                <p>Based on {product.reviews} customer reviews with an average rating of {product.rating}/5.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
