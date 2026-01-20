
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Filter, X, Calendar, Fuel, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BusListing = () => {
  const [filters, setFilters] = useState({
    condition: 'all',
    minPrice: '',
    maxPrice: '',
    minYear: '',
    maxYear: ''
  });

  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const buses = [
    {
      id: 1,
      name: 'Ashok Leyland',
      image: '/buses-images/bus-1 (1).jpeg',
      price: '₹18,00,000',
      priceValue: 1800000,
      condition: 'Good',
      mileage: null,
      year: 2017,
      transmission: 'Manual',
      fuelType: 'Diesel',
      seatingCapacity: '31 Sofa',
      location: 'UP Passing'
    },
    {
      id: 2,
      name: 'Ashok Leyland',
      image: '/buses-images/bus-2 (1).jpeg',
      price: '₹19,00,000',
      priceValue: 1900000,
      condition: 'Good',
      mileage: null,
      year: 2018,
      transmission: 'Manual',
      fuelType: 'Diesel',
      seatingCapacity: '31 Sofa',
      location: 'UP Passing'
    }
  ];

  const clearFilters = () => {
    setFilters({
      condition: 'all',
      minPrice: '',
      maxPrice: '',
      minYear: '',
      maxYear: ''
    });
  };

  const filteredAndSortedBuses = useMemo(() => {
    let result = buses.filter(bus => {
      if (filters.condition !== 'all' && bus.condition !== filters.condition) {
        return false;
      }
      if (filters.minPrice && bus.priceValue < Number(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && bus.priceValue > Number(filters.maxPrice)) {
        return false;
      }
      if (filters.minYear && bus.year < Number(filters.minYear)) {
        return false;
      }
      if (filters.maxYear && bus.year > Number(filters.maxYear)) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceValue - a.priceValue);
        break;
      case 'newest':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'year-old':
        result.sort((a, b) => a.year - b.year);
        break;
      default:
        break;
    }

    return result;
  }, [filters, sortBy]);

  // Bus Card Component - matching Home page style
  const BusCard = ({ bus }) => (
    <Link to={`/bus/${bus.id}`}>
      <motion.div
        whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(220, 38, 38, 0.15)' }}
        className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group border border-gray-100"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={bus.image}
            alt={bus.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-800 rounded-full">
              {bus.condition}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
            {bus.name}
          </h3>
          <p className="text-2xl font-bold text-primary-500 mb-2">{bus.price}</p>
          <p className="text-sm text-gray-600">{bus.year} • {bus.location}</p>

          {/* Specs */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Fuel className="w-3.5 h-3.5" />
              {bus.fuelType}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {bus.seatingCapacity}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );

  return (
    <>
      <Helmet>
        <title>Browse Second-Hand Buses - Motor Mandi</title>
        <meta name="description" content="Find quality second-hand buses for sale across India. Browse verified listings with detailed specifications and pricing." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header Section - matching Home page hero style */}
        <div className="bg-primary-700 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
                Browse Collection
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Second-Hand Buses
              </h1>
              <p className="text-lg text-white/80 max-w-2xl">
                Discover quality pre-owned buses from trusted sellers across India
              </p>
            </motion.div>
          </div>
        </div>

        {/* Filter Bar - Mobile */}
        <div className="sticky top-0 z-30 bg-white border-b border-gray-200 lg:hidden">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 border-0 focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="year-old">Year: Old to New</option>
            </select>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Desktop Sidebar - matching feature card style */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary-500 hover:text-primary-600 font-medium"
                  >
                    Clear all
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Condition */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condition
                    </label>
                    <select
                      value={filters.condition}
                      onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="all">All Conditions</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  {/* Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Year Range
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="From"
                        value={filters.minYear}
                        onChange={(e) => setFilters({ ...filters, minYear: e.target.value })}
                        className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <input
                        type="number"
                        placeholder="To"
                        value={filters.maxYear}
                        onChange={(e) => setFilters({ ...filters, maxYear: e.target.value })}
                        className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  {/* Sort */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="year-old">Year: Old to New</option>
                    </select>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredAndSortedBuses.length}</span> buses
                </p>
              </div>

              {filteredAndSortedBuses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAndSortedBuses.map((bus, index) => (
                    <motion.div
                      key={bus.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <BusCard bus={bus} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-xl shadow-md">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Filter className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-900 font-semibold text-lg">No buses found</p>
                  <p className="text-gray-500 mt-1">Try adjusting your filters</p>
                  <Button
                    onClick={clearFilters}
                    className="mt-6 bg-primary-500 hover:bg-primary-600 text-white rounded-lg px-6 py-2"
                  >
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filter Sheet */}
        <AnimatePresence>
          {isMobileFilterOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setIsMobileFilterOpen(false)}
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute left-0 top-0 h-full w-full max-w-sm bg-white shadow-xl overflow-y-auto"
              >
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-4 space-y-6">
                  {/* Condition */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condition
                    </label>
                    <select
                      value={filters.condition}
                      onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="all">All Conditions</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  {/* Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Year Range
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder="From"
                        value={filters.minYear}
                        onChange={(e) => setFilters({ ...filters, minYear: e.target.value })}
                        className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <input
                        type="number"
                        placeholder="To"
                        value={filters.maxYear}
                        onChange={(e) => setFilters({ ...filters, maxYear: e.target.value })}
                        className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex gap-3">
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    className="flex-1 border-gray-300 text-gray-700 rounded-lg py-3"
                  >
                    Clear All
                  </Button>
                  <Button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="flex-1 bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-3"
                  >
                    Show Results
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default BusListing;
