import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function TestimonialCard({ name, title, message, rating, delay = 0 }) {
  return (
    <motion.div
      className="bg-white p-8 rounded-2xl card-shadow"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={18} className="fill-brand-gold text-brand-gold" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-600 mb-6 italic leading-relaxed">
        "{message}"
      </p>

      {/* Author */}
      <div>
        <p className="font-bold text-brand-dark">{name}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </motion.div>
  )
}
