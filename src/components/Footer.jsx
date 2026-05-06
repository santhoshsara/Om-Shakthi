import { motion } from 'framer-motion'
import { Facebook, Linkedin, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-brand-dark via-[#0c3a28] to-brand-dark text-white py-6">
      <div className="absolute inset-x-0 top-0 h-24 bg-brand-gold/5 blur-3xl opacity-25 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:[grid-template-columns:1.2fr_1fr_1fr_1fr] gap-4 mb-4">
          {/* Brand */}
          <motion.div className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold tracking-wide text-brand-gold mb-2">
              Om Shakthi
            </h3>
            <p className="text-gray-300 text-sm leading-6">
              Redefining Chennai's skyline through architectural brilliance and unmatched construction integrity since 1998.
            </p>
            <div className="flex gap-2 mt-3">
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base font-semibold mb-3">Navigation</h4>
            <ul className="space-y-2 text-gray-300 text-sm leading-6">
              <li><a href="/" className="hover:text-brand-gold transition-colors">Home</a></li>
              <li><a href="/properties" className="hover:text-brand-gold transition-colors">Properties</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-gray-300 text-sm leading-6">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Sitemap</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Legal Advisory</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="space-y-3">
              <h4 className="text-base font-semibold mb-2">Contact Us</h4>
              <div className="space-y-2 text-gray-300 text-sm leading-6">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-brand-gold flex-shrink-0" />
                  <span>Chennai, Tamil Nadu 600091</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={18} className="text-brand-gold flex-shrink-0" />
                  <a href="tel:+919876543210" className="hover:text-brand-gold transition-colors">
                    +91 7695953999
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} className="text-brand-gold flex-shrink-0" />
                  <a href="mailto:omshakthipromoters@gmail.com" className="hover:text-brand-gold transition-colors">
                    omshakthipromoters@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-brand-gold/10 pt-4">
          <p className="text-center text-xs text-gray-400">
            © {currentYear} OM SHAKTHI PROMOTERS. ALL ARCHITECTURAL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  )
}
