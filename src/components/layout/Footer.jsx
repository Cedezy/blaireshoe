import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

const links = {
  'Quick Links': [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  Categories: [
    { label: 'Running', to: '/shop' },
    { label: 'Casual', to: '/shop' },
    { label: 'Sports', to: '/shop' },
    { label: 'Basketball', to: '/shop' },
    { label: 'Lifestyle', to: '/shop' },
  ],
}

const contactInfo = [
  { icon: Mail,   value: 'support@shoehub.com' },
  { icon: Phone,  value: '+1 (555) 123-4567' },
  { icon: MapPin, value: '123 Fashion Ave, New York, NY' },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">

      {/* Main grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-gray-200 dark:border-gray-800">

        {/* Brand */}
        <div className="px-10 py-12 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800">
          <Link to="/" className="font-serif text-lg font-normal text-gray-900 dark:text-white block mb-4">
            ShoeHub
          </Link>
          <p className="text-xs text-gray-400 dark:text-gray-600 font-light leading-relaxed mb-8 max-w-[180px]">
            Your destination for premium sneakers and footwear.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="text-gray-400 dark:text-gray-600 hover:text-gray-900 dark:hover:text-white transition"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="px-10 py-12 border-b md:border-b-0 lg:border-r border-gray-200 dark:border-gray-800">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-6">
            Quick Links
          </p>
          <ul className="space-y-3">
            {links['Quick Links'].map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="text-sm font-light text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="px-10 py-12 border-b md:border-b md:border-r lg:border-b-0 border-gray-200 dark:border-gray-800">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-6">
            Categories
          </p>
          <ul className="space-y-3">
            {links.Categories.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="text-sm font-light text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="px-10 py-12">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-600 font-medium mb-6">
            Contact
          </p>
          <ul className="space-y-4">
            {contactInfo.map(({ icon: Icon, value }) => (
              <li key={value} className="flex items-start gap-3">
                <Icon size={13} className="text-gray-400 dark:text-gray-600 mt-0.5 shrink-0" />
                <span className="text-xs font-light text-gray-500 dark:text-gray-400 leading-relaxed">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-10 py-5">
        <span className="text-xs text-gray-400 dark:text-gray-600 font-light">
          © {new Date().getFullYear()} ShoeHub. All rights reserved.
        </span>
        <span className="text-xs text-gray-300 dark:text-gray-700 font-light">
          School Project Demo
        </span>
      </div>

    </footer>
  )
}