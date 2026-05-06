import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function Timeline() {
  const steps = [
    { number: '01', title: 'Plan', description: 'We learn about your dreams and begin shaping your vision' },
    { number: '02', title: 'Design', description: 'Expert architects create blueprints matching your requirements' },
    { number: '03', title: 'Build', description: 'Construction begins with quality materials and skilled workforce' },
    { number: '04', title: 'Deliver', description: 'We hand over your perfect property with care and dedication' }
  ]

  return (
    <section className="py-12 md:py-16 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-brand-dark mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Construction Journey
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            A comprehensive process ensuring quality and precision at every step
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-4">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
            >
              {/* Circle */}
              <div className="flex flex-col items-center">
                <motion.div
                  className="w-20 h-20 bg-brand-dark rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 relative z-10"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' }}
                >
                  {step.number}
                </motion.div>

                {/* Connecting Line */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-1/2 w-full h-1 bg-brand-gold/30 -z-0 -translate-y-1/2" />
                )}

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
