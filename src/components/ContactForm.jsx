import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission - for now just reset
    console.log('Form submitted:', formData)
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
              Request a Call Back
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We're here to help you find your perfect property or discuss your construction needs. Get in touch with our expert team.
            </p>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">PHONE</p>
                <a href="tel:+919876543210" className="text-xl font-bold text-brand-dark hover:text-brand-gold transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">EMAIL</p>
                <a href="mailto:info@omshakthipromoters.com" className="text-xl font-bold text-brand-dark hover:text-brand-gold transition-colors">
                  info@omshakthipromoters.com
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">ADDRESS</p>
                <p className="text-lg font-semibold text-brand-dark">
                  Chennai, Tamil Nadu, India
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-gold focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-gold focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-gold focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-gold focus:outline-none transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              className="btn-gold w-full text-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Submit Request
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
