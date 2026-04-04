import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import StatsSection from '../components/StatsSection'
import PropertyCard from '../components/PropertyCard'
import Timeline from '../components/Timeline'
import TestimonialCard from '../components/TestimonialCard'
import ContactForm from '../components/ContactForm'
import { Building2, Hammer, Users, Award } from 'lucide-react'
import { properties } from '../data/properties'

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: 'Premium Land Plots',
      description: 'Discover bespoke residences and commercial landmarks in Chennai\'s most coveted corridors'
    },
    {
      icon: Hammer,
      title: 'Construction Services',
      description: 'From concept to completion, we deliver architectural excellence with precision'
    },
    {
      icon: Award,
      title: 'Legal Assistance',
      description: 'Complete documentation and legal support for all your real estate transactions'
    }
  ]

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      title: 'Homeowner',
      message: 'Excellent service and professionalism. The entire team made our house purchase seamless and enjoyable.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      title: 'Business Owner',
      message: 'Best investment we made. Their expertise and dedication helped us secure the perfect commercial space.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      title: 'Property Investor',
      message: 'Worth a gold medal through their service. The entire process was hassle-free and highly professional.',
      rating: 5
    }
  ]

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Expertise Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
              Our Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive real estate solutions delivering premium quality and unmatched service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ServiceCard
                key={idx}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={idx * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Properties */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="flex justify-between items-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
                Featured Properties
              </h2>
              <p className="text-lg text-gray-600">
                Handpicked premium listings across Chennai
              </p>
            </div>
            <a
              href="/properties"
              className="btn-gold hidden md:inline-block"
            >
              View All →
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 6).map((property, idx) => (
              <PropertyCard
                key={property.id}
                property={property}
                delay={idx * 0.15}
              />
            ))}
          </div>

          <div className="mt-12 md:hidden">
            <a
              href="/properties"
              className="btn-primary block text-center"
            >
              View All Properties
            </a>
          </div>
        </div>
      </section>

      {/* Construction Journey */}
      <Timeline />

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied clients who found their dream properties with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard
                key={idx}
                {...testimonial}
                delay={idx * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
    </div>
  )
}
