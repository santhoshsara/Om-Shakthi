import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark shadow-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-white hover:text-brand-gold transition-colors"
          >
            OM SHAKTHI PROMOTERS
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/properties"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              Properties
            </Link>
            <a
              href="#services"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              className="btn-gold"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden pb-4 flex flex-col gap-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/"
              className="text-white hover:text-brand-gold transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/properties"
              className="text-white hover:text-brand-gold transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Properties
            </Link>
            <a
              href="#services"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="text-white hover:text-brand-gold transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              className="btn-gold block text-center"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
