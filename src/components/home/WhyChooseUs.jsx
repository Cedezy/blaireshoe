import { motion } from 'framer-motion'
import { Truck, Shield, Award, Headphones } from 'lucide-react'

const features = [
  {
    num: '01',
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Free shipping on orders over $100. Delivered within 2–5 business days.',
  },
  {
    num: '02',
    icon: Shield,
    title: 'Secure Payment',
    description: '100% secure checkout with encrypted payment processing.',
  },
  {
    num: '03',
    icon: Award,
    title: 'Quality Products',
    description: 'Only authentic, premium footwear from trusted brands.',
  },
  {
    num: '04',
    icon: Headphones,
    title: 'Customer Support',
    description: '24/7 dedicated support team ready to help you.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="border-b border-gray-200 dark:border-gray-800">

      {/* Section header */}
      <div className="flex items-center gap-2 px-10 py-4 border-b border-gray-200 dark:border-gray-800">
        <span className="inline-block w-6 h-px bg-gray-400 dark:bg-gray-600" />
        <span className="text-xs tracking-widest uppercase text-gray-400 dark:text-gray-500 font-medium">
          Why ShoeHub
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`
              px-8 py-10
              border-b border-gray-200 dark:border-gray-800
              ${i % 4 !== 3 ? 'lg:border-r lg:border-gray-200 lg:dark:border-gray-800' : ''}
              ${i % 2 !== 1 ? 'sm:border-r sm:border-gray-200 sm:dark:border-gray-800 lg:border-r-0' : ''}
            `}
          >
            <span className="block text-xs tracking-widest text-gray-300 dark:text-gray-700 font-medium mb-7">
              {feature.num}
            </span>
            <feature.icon size={20} className="text-gray-400 dark:text-gray-500 mb-4" />
            <h3 className="font-serif text-lg font-normal text-gray-900 dark:text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  )
}