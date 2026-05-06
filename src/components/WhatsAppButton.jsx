import { motion } from 'framer-motion'
import whatsappImage from '../assets/whatsapp.jpg'

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/917695953999"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-white p-2 rounded-full shadow-lg hover:shadow-2xl"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img
        src={whatsappImage}
        alt="WhatsApp"
        className="h-12 w-12 rounded-full object-cover"
      />

      <motion.div
        className="absolute inset-0 rounded-full bg-green-500 opacity-0"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.a>
  )
}
