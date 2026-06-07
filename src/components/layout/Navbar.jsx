import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Heart, User, Menu, X, Moon, Sun } from 'lucide-react'
import SearchBar from '../ui/SearchBar'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useTheme } from '../../context/ThemeContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/login', label: 'Login' },
  { to: '/signup', label: 'Signup' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { darkMode, toggleTheme } = useTheme()

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
      <div className="flex h-14 items-center justify-between px-10">

        {/* Logo */}
        <Link to="/" className="font-serif text-lg font-normal tracking-tight text-gray-900 dark:text-white shrink-0">
          ShoeHub
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-xs tracking-wide font-medium uppercase transition ${
                  isActive
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Search + actions */}
        <div className="flex items-center gap-1">
          <div className="hidden lg:block mr-2">
            <SearchBar />
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button className="relative hidden sm:block p-2 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
            <Heart size={17} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-gray-900 dark:bg-white" />
            )}
          </button>

          <Link
            to="/cart"
            className="relative p-2 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition"
          >
            <ShoppingCart size={17} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-gray-900 dark:bg-white" />
            )}
          </Link>

          <button className="hidden md:block p-2 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
            <User size={17} />
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25, ease: 'easeInOut' }}
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-white dark:bg-gray-950 border-l border-gray-200 dark:border-gray-800 lg:hidden"
            >
              <div className="flex items-center justify-between px-6 h-14 border-b border-gray-200 dark:border-gray-800">
                <span className="font-serif text-base text-gray-900 dark:text-white">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                <SearchBar onClose={() => setMobileOpen(false)} />
              </div>

              <nav className="flex flex-col px-6 py-6 gap-0">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-3 text-sm font-medium border-b border-gray-100 dark:border-gray-800 transition ${
                        isActive
                          ? 'text-gray-900 dark:text-white'
                          : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}