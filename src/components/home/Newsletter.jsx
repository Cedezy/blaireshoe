import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const { addToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    addToast('Successfully subscribed to newsletter!')
    setEmail('')
  }

  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Newsletter
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2"
      >
        {/* Left — copy */}
        <div className="px-10 py-14 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-800">
          <h2 className="font-serif text-4xl font-normal leading-tight tracking-tight text-gray-900 dark:text-white mb-3">
            Stay in the loop.
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-xs">
            Exclusive deals, new arrivals, and style tips — delivered to your inbox.
          </p>
        </div>

        {/* Right — form */}
        <div className="flex items-center px-10 py-14">
          <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-0 border border-gray-200 dark:border-gray-800">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5 text-sm bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 outline-none border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-gray-800"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium transition hover:opacity-80 active:scale-95 whitespace-nowrap"
            >
              Subscribe
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </motion.div>

    </section>
  )
}