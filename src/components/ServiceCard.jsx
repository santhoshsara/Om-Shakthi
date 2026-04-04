import { motion } from 'framer-motion'

export default function ServiceCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      className="bg-white p-8 rounded-2xl card-shadow hover:scale-105 transition-transform"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-center w-16 h-16 bg-brand-gold rounded-full mb-4">
        <Icon size={32} className="text-brand-dark" />
      </div>
      <h3 className="text-xl font-bold text-brand-dark mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  )
}
