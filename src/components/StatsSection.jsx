import { motion } from 'framer-motion'

export default function StatsSection() {
  const stats = [
    { number: '12+', label: 'Years of Excellence' },
    { number: '500+', label: 'Projects Delivered' },
    { number: '1000+', label: 'Happy Clients' }
  ]

  return (
    <section className="py-16 md:py-24 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              <motion.h3
                className="text-5xl md:text-6xl font-bold text-brand-gold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.8 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.h3>
              <p className="text-lg text-gray-200">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
