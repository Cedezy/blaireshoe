import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()
  const { addToast } = useToast()

  const shipping = cartTotal > 100 ? 0 : 9.99
  const tax = cartTotal * 0.08
  const total = cartTotal + shipping + tax

  if (cart.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Looks like you haven't added any shoes yet. Browse our collection and find your perfect pair!"
        actionLabel="Start Shopping"
        actionLink="/shop"
      />
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-extrabold text-secondary dark:text-white">
        Shopping Cart
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <motion.div
              key={`${item.id}-${item.size}-${item.color}`}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm sm:gap-6 sm:p-6 dark:bg-slate-800"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-32 sm:w-32"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs text-gray-400">{item.brand}</p>
                  <h3 className="font-semibold text-secondary dark:text-white">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    Size: {item.size} · Color: {item.color}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-gray-200 dark:border-slate-600">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                      }
                      className="p-2 text-gray-500 hover:text-primary"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                      }
                      className="p-2 text-gray-500 hover:text-primary"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-bold text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  removeFromCart(item.id, item.size, item.color)
                  addToast('Item removed from cart', 'info')
                }}
                className="self-start rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="h-fit rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
          <h2 className="mb-6 text-lg font-bold text-secondary dark:text-white">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Shipping</span>
              <span className="font-medium">
                {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 dark:border-slate-700">
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          {cartTotal < 100 && (
            <p className="mt-3 text-xs text-gray-400">
              Add ${(100 - cartTotal).toFixed(2)} more for free shipping!
            </p>
          )}
          <button
            onClick={() => addToast('Checkout demo — school project!', 'info')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingBag size={18} />
            Proceed to Checkout
          </button>
          <Link
            to="/shop"
            className="mt-3 block text-center text-sm text-primary hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
