import { motion } from 'framer-motion'
import { MapPin, Maximize2, Home } from 'lucide-react'

export default function PropertyCard({ property, delay = 0 }) {
  return (
    <motion.div
      className="bg-white rounded-2xl overflow-hidden card-shadow group hover:scale-105 transition-transform"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      {/* Image Container */}
      <div className="relative h-64 md:h-72 overflow-hidden bg-gray-200">
        <div
          className="w-full h-full bg-gradient-to-br from-brand-dark/20 to-brand-gold/10 group-hover:scale-110 transition-transform duration-300"
          style={{
            backgroundImage: `linear-gradient(135deg, #0B3D2E 0%, #1a5a45 100%)`
          }}
        />
        {property.badge && (
          <div className="absolute top-4 left-4 bg-brand-gold text-brand-dark px-4 py-2 rounded-full text-sm font-bold">
            {property.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-3">
          <span className="text-brand-gold text-sm font-semibold uppercase tracking-wider">
            {property.type}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-brand-dark mb-2">
          {property.title}
        </h3>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin size={18} className="mr-2" />
          <span>{property.location}</span>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center">
            <Maximize2 size={18} className="text-brand-gold mr-2" />
            <span className="text-sm text-gray-600">{property.area}</span>
          </div>
          {property.bedrooms && (
            <div className="flex items-center">
              <Home size={18} className="text-brand-gold mr-2" />
              <span className="text-sm text-gray-600">{property.bedrooms} BHK</span>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {property.features?.map((feature, idx) => (
            <span
              key={idx}
              className="text-xs bg-brand-light text-brand-dark px-2 py-1 rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Starting Price</p>
            <p className="text-3xl font-bold text-brand-dark">
              {property.price}
            </p>
          </div>
          <motion.button
            className="bg-brand-gold text-brand-dark px-4 py-2 rounded-full font-semibold hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
