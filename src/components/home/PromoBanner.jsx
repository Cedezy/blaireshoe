import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function CountdownTimer() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const end = new Date()
    end.setDate(end.getDate() + 7)

    const tick = () => {
      const diff = end - new Date()
      if (diff <= 0) return
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hrs', value: time.hours },
    { label: 'Min', value: time.minutes },
    { label: 'Sec', value: time.seconds },
  ]

  return (
    <div className="flex items-end gap-6">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-end gap-6">
          <div className="text-center">
            <p className="font-serif text-4xl font-normal text-gray-900 dark:text-white leading-none tabular-nums">
              {String(u.value).padStart(2, '0')}
            </p>
            <p className="mt-1.5 text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
              {u.label}
            </p>
          </div>
          {i < 3 && (
            <span className="text-2xl text-gray-300 dark:text-gray-700 leading-none pb-6 -ml-3">:</span>
          )}
        </div>
      ))}
    </div>
  )
}

export default function PromoBanner() {
  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Limited Time
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2"
      >
        {/* Left — copy */}
        <div className="flex flex-col justify-center px-10 py-16 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-800">
          <h2 className="font-serif text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-gray-900 dark:text-white mb-3">
            Summer Sale
          </h2>
          <p className="font-serif text-2xl italic text-gray-400 dark:text-gray-500 mb-10">
            Up to 50% off.
          </p>

          <CountdownTimer />

          <div className="mt-10">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-6 py-3 transition hover:opacity-80 active:scale-95"
            >
              Shop the sale
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Right — image */}
        <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-900 min-h-72 lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&h=500&fit=crop"
            alt="Sale shoes"
            className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </motion.div>

    </section>
  )
}