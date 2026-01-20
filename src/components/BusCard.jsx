
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Fuel, Users, Calendar, Gauge, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BusCard = ({ bus }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/bus/${bus.id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    // Add to favorites logic here
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'Excellent':
        return 'bg-green-100 text-green-800';
      case 'Good':
        return 'bg-blue-100 text-blue-800';
      case 'Fair':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatMileage = (mileage) => {
    if (mileage === null || mileage === undefined) {
      return 'N/A';
    }
    if (mileage >= 100000) {
      return `${(mileage / 100000).toFixed(1)} Lakh km`;
    }
    return `${mileage.toLocaleString()} km`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(220, 38, 38, 0.15)' }}
      transition={{ duration: 0.3 }}
      onClick={handleCardClick}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group"
    >
      {/* Image Container */}
      <div className="relative h-40 sm:h-48 md:h-52 overflow-hidden">
        <img
          src={bus.image}
          alt={bus.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Condition Badge */}
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${getConditionColor(bus.condition)}`}>
          {bus.condition}
        </span>
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-primary-50 transition-colors"
        >
          <Heart className="w-4 h-4 text-gray-600 hover:text-primary-500" />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        {/* Title and Price */}
        <div className="mb-2 sm:mb-3">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-primary-500 transition-colors truncate">
            {bus.name}
          </h3>
          <p className="text-lg sm:text-xl font-bold text-primary-500 mt-1">
            {bus.price}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-600">
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">{bus.year}</span>
          </div>
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <Gauge className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">{formatMileage(bus.mileage)}</span>
          </div>
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <Fuel className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">{bus.fuelType}</span>
          </div>
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">{bus.seatingCapacity}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100">
          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm text-gray-500 truncate">{bus.location}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default BusCard;
