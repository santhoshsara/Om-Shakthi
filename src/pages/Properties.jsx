import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import PropertyCard from '../components/PropertyCard'
import { properties, locations, propertyTypes, priceRanges } from '../data/properties'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'

const ITEMS_PER_PAGE = 6

export default function Properties() {
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState({
    location: 'All Locations',
    type: 'All Types',
    priceRange: 0
  })

  // Filter properties
  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
      const locationMatch = filters.location === 'All Locations' || prop.location === filters.location
      const typeMatch = filters.type === 'All Types' || prop.type === filters.type
      const priceRange = priceRanges[filters.priceRange]
      const priceMatch = prop.priceSort >= priceRange.min && prop.priceSort <= priceRange.max
      return locationMatch && typeMatch && priceMatch
    })
  }, [filters])

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedProperties = filteredProperties.slice(startIdx, startIdx + ITEMS_PER_PAGE)

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: name === 'priceRange' ? parseInt(value) : value
    }))
    setCurrentPage(1) // Reset to first page when filter changes
  }

  return (
    <div className="overflow-x-hidden pt-20">
      {/* Page Header */}
      <section className="py-12 md:py-16 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="text-brand-gold text-sm uppercase tracking-widest font-semibold">
              Curated Listings
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-3 mb-4">
              Explore Architectural Excellence
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Discover bespoke residences and commercial landmarks in Chennai's most coveted corridors. Each space is a testament to sustainable luxury.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-30 bg-white border-b border-gray-200 py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <select
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-brand-gold focus:outline-none"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Property Type Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Property Type
              </label>
              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-brand-gold focus:outline-none"
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price Range
              </label>
              <select
                name="priceRange"
                value={filters.priceRange}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-brand-gold focus:outline-none"
              >
                {priceRanges.map((range, idx) => (
                  <option key={idx} value={idx}>{range.label}</option>
                ))}
              </select>
            </div>

            {/* Apply Filters Button */}
            <div className="flex items-end">
              <motion.button
                className="btn-primary w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage(1)}
              >
                Apply Filters
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4">
          {paginatedProperties.length > 0 ? (
            <>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {paginatedProperties.map((property, idx) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    delay={idx * 0.1}
                  />
                ))}
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <motion.div
                  className="flex justify-center items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border-2 border-gray-300 rounded-lg hover:border-brand-gold disabled:opacity-50"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx + 1}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                        currentPage === idx + 1
                          ? 'bg-brand-dark text-white'
                          : 'border-2 border-gray-300 hover:border-brand-gold'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border-2 border-gray-300 rounded-lg hover:border-brand-gold disabled:opacity-50"
                  >
                    <ChevronRight size={20} />
                  </button>
                </motion.div>
              )}
            </>
          ) : (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-2xl font-bold text-gray-600 mb-4">
                No properties found
              </p>
              <p className="text-gray-500">
                Try adjusting your filters to find what you're looking for
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section - Right Side */}
      <motion.section
        className="py-16 md:py-24 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-brand-dark to-brand-dark/80 rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Can't find what you're looking for?
            </h2>
            <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
              Our concierge service helps you locate off-market exclusive properties that match your specific criteria.
            </p>
            <motion.a
              href="https://wa.me/917695953999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={20} />
              Speak with an Advisor
            </motion.a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
