import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const { addToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    addToast("Message sent! We'll get back to you soon.")
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: Mail,    label: 'Email',   value: 'blaireshoe@shoehub.com' },
    { icon: Phone,   label: 'Phone',   value: '09126789864' },
    { icon: MapPin,  label: 'Address', value: 'Napolan, Pagadian City, Philippines' },
    { icon: Clock,   label: 'Hours',   value: 'Mon – Fri: 9AM – 6PM EST' },
  ]

  const inputClass = `
    w-full px-0 py-3 text-sm bg-transparent border-0 border-b border-gray-200
    dark:border-gray-800 text-gray-900 dark:text-white
    placeholder:text-gray-400 dark:placeholder:text-gray-600
    outline-none focus:border-gray-900 dark:focus:border-white transition-colors
  `

  return (
    <div className="font-sans ">

      {/* Page header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Contact
        </span>
      </div>

      <div className="grid lg:grid-cols-2 min-h-[80vh]">

        {/* Left — info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between px-10 py-16 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-800"
        >
          <div>
            <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-gray-900 dark:text-white mb-4">
              Let's talk.
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-xs">
              Have a question or need help? We'd love to hear from you.
            </p>
          </div>

          {/* Contact details */}
          <div className="mt-16 flex flex-col divide-y divide-gray-100 dark:divide-gray-800">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center justify-between py-4"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={15} className="text-gray-400 dark:text-gray-500 shrink-0" />
                  <span className="text-xs tracking-wide uppercase text-gray-400 dark:text-gray-500 font-medium">
                    {item.label}
                  </span>
                </div>
                <span className="text-sm text-gray-900 dark:text-white font-light">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="px-10 py-16"
        >
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium mb-1">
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
            </div>

            <div className="mt-10">
              <label className="block text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium mb-1">
                Subject
              </label>
              <input
                type="text"
                required
                placeholder="What's this about?"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="mt-10 flex-1">
              <label className="block text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium mb-1">
                Message
              </label>
              <textarea
                required
                rows={6}
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-8 py-3.5 transition hover:opacity-80 active:scale-95"
              >
                Send message
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </div>
  )
}