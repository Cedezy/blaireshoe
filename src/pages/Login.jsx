import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // handle login
  }

  const inputClass = `
    w-full px-0 py-3 text-sm bg-transparent border-0 border-b border-gray-200
    dark:border-gray-800 text-gray-900 dark:text-white
    placeholder:text-gray-400 dark:placeholder:text-gray-600
    outline-none focus:border-gray-900 dark:focus:border-white transition-colors
  `

  return (
    <div className="font-sans min-h-[80vh] grid lg:grid-cols-2 p-10">

      {/* Left — branding panel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex flex-col justify-between px-16 py-20 border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900"
      >
        <Link to="/" className="font-serif text-lg font-normal text-gray-900 dark:text-white">
          ShoeHub
        </Link>

        <div>
          <h2 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-gray-900 dark:text-white mb-4">
            Welcome<br /><em className="italic text-gray-400 dark:text-gray-600">back.</em>
          </h2>
          <p className="text-sm text-gray-400 dark:text-gray-600 font-light leading-relaxed max-w-xs">
            Sign in to access your orders, wishlist, and exclusive member deals.
          </p>
        </div>

        <p className="text-xs text-gray-300 dark:text-gray-700 font-light">
          © {new Date().getFullYear()} ShoeHub
        </p>
      </motion.div>

      {/* Right — form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col justify-center px-10 lg:px-20 py-16"
      >
        {/* Mobile logo */}
        <Link to="/" className="lg:hidden font-serif text-lg font-normal text-gray-900 dark:text-white mb-12">
          ShoeHub
        </Link>

        {/* Header */}
        <div className="flex items-center gap-2 mb-10">
          <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
          <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
            Sign In
          </span>
        </div>

        <form onSubmit={handleSubmit} className="max-w-sm w-full">

          {/* Email */}
          <div className="mb-8">
            <label className="block text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[10px] tracking-wide uppercase text-gray-400 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white transition underline underline-offset-2"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={inputClass + ' pr-8'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 bottom-3 text-gray-400 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white transition"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-8 py-3.5 w-full justify-center transition hover:opacity-80 active:scale-95"
          >
            Sign in
            <ArrowRight size={15} />
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <span className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
            <span className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600">or</span>
            <span className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
          </div>

          {/* Register */}
          <p className="text-xs text-center text-gray-400 dark:text-gray-600 font-light">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-gray-900 dark:text-white font-medium underline underline-offset-4 hover:opacity-60 transition"
            >
              Create one
            </Link>
          </p>
        </form>
      </motion.div>

    </div>
  )
}