import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import StarRating from './StarRating'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    addToast(`${product.name} added to cart!`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    addToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      inWishlist ? 'info' : 'success'
    )
  }

  return (
    <div className="group flex flex-col bg-white dark:bg-gray-950">
      <Link to={`/product/${product.id}`} className="block">

        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-900">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />

          {/* Badge */}
          {product.badge && (
            <span className="absolute left-3 top-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-medium tracking-widest uppercase px-2.5 py-1">
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute right-3 top-3 p-1.5 transition ${
              inWishlist
                ? 'text-gray-900 dark:text-white'
                : 'text-gray-300 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white'
            }`}
            aria-label="Toggle wishlist"
          >
            <Heart size={17} className={inWishlist ? 'fill-current' : ''} />
          </button>
        </div>

        {/* Info */}
        <div className="px-4 pt-3 pb-2">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-1">
            {product.brand}
          </p>
          <h3 className="text-sm font-medium text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition-colors">
            {product.name}
          </h3>
          <StarRating rating={product.rating} size={12} />
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 dark:text-gray-600 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Add to cart — slides up on hover */}
      <div className="px-4 pb-4 pt-2 mt-auto">
        <button
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-xs font-medium tracking-wide uppercase py-2.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:border-gray-900 dark:hover:bg-white dark:hover:text-gray-900 dark:hover:border-white"
        >
          <ShoppingCart size={13} />
          Add to cart
        </button>
      </div>
    </div>
  )
}