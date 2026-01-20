
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, MapPin, Send, Check, Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const BusDetailPage = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', phone: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const enquiryFormRef = React.useRef(null);

  const scrollToEnquiry = () => {
    enquiryFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Bus Data
  const allBuses = [
    {
      id: 1,
      name: 'Ashok Leyland',
      images: [
        '/buses-images/bus-1 (1).jpeg',
        '/buses-images/bus-1 (2).jpeg',
        '/buses-images/bus-1 (3).jpeg',
        '/buses-images/bus-1 (4).jpeg',
        '/buses-images/bus-1 (5).jpeg',
        '/buses-images/bus-1 (6).jpeg',
        '/buses-images/bus-1 (7).jpeg',
        '/buses-images/bus-1 (8).jpeg'
      ],
      price: '₹18,00,000',
      condition: 'Good',
      mileage: null,
      year: 2017,
      transmission: 'Manual',
      fuelType: 'Diesel',
      seatingCapacity: '31 Sofa',
      location: 'UP Passing',
      description: 'UP Passing, All India Permit, No Loan on Bus. Well-maintained Ashok Leyland sleeper bus in good condition. Ready for immediate use.',
      features: ['Non AC', '31 Sofa Sleeper', 'All India Permit'],
      seller: {
        name: 'Motor Mandi',
        phone: '+91 98765 43210',
        location: 'Dabhan'
      }
    },
    {
      id: 2,
      name: 'Ashok Leyland',
      images: [
        '/buses-images/bus-2 (1).jpeg',
        '/buses-images/bus-2 (2).jpeg',
        '/buses-images/bus-2 (3).jpeg',
        '/buses-images/bus-2 (4).jpeg',
        '/buses-images/bus-2 (5).jpeg',
        '/buses-images/bus-2 (6).jpeg',
        '/buses-images/bus-2 (7).jpeg',
        '/buses-images/bus-2 (8).jpeg',
        '/buses-images/bus-2 (9).jpeg'
      ],
      price: '₹19,00,000',
      condition: 'Good',
      mileage: null,
      year: 2018,
      transmission: 'Manual',
      fuelType: 'Diesel',
      seatingCapacity: '31 Sofa',
      location: 'UP Passing',
      description: 'UP Passing, All India Permit, No Loan on Bus. Well-maintained Ashok Leyland sleeper bus in good condition. Ready for immediate use.',
      features: ['Non AC', '31 Sofa Sleeper', 'All India Permit'],
      seller: {
        name: 'Motor Mandi',
        phone: '+91 98765 43210',
        location: 'Dabhan'
      }
    }
  ];

  const bus = allBuses.find(b => b.id === parseInt(id)) || allBuses[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === bus.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? bus.images.length - 1 : prev - 1));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.phone) {
      try {
        // Fire webhook for buy enquiry
        await fetch('https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjcwNTZjMDYzNDA0MzQ1MjY4NTUzYzUxMzQi_pc', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'buy_enquiry',
            name: contactForm.name,
            number: contactForm.phone,
            busName: bus?.name,
            busPrice: bus?.price
          }),
        });
      } catch (error) {
        console.error('Webhook error:', error);
      }

      setFormSubmitted(true);
      setContactForm({ name: '', phone: '' });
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

  const conditionColors = {
    Excellent: 'bg-green-100 text-green-800',
    Good: 'bg-blue-100 text-blue-800',
    Fair: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <>
      <Helmet>
        <title>{bus.name} - Motor Mandi</title>
        <meta name="description" content={`Buy ${bus.name} for ${bus.price}. ${bus.condition} condition.`} />
      </Helmet>

      <div className="bg-gray-50 min-h-screen pb-24 lg:pb-0">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <nav className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm overflow-x-auto">
              <Link to="/" className="text-gray-500 hover:text-primary-500 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <Link to="/buses" className="text-gray-500 hover:text-primary-500 transition-colors">
                Buses
              </Link>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <span className="text-gray-900 font-medium truncate">{bus.name}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column - Images and Details */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 order-1">
              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-md p-2 sm:p-4"
              >
                <div className="relative h-56 sm:h-80 md:h-96 lg:h-[500px] rounded-xl sm:rounded-2xl overflow-hidden bg-gray-100">
                  <img
                    src={bus.images[currentImageIndex]}
                    alt={`${bus.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />

                  {/* Navigation Arrows */}
                  {bus.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-800" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-800" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {bus.images.length}
                  </div>
                </div>

                {/* Thumbnail Navigation */}
                {bus.images.length > 1 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                    {bus.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative flex-shrink-0 w-16 h-14 sm:w-20 sm:h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentImageIndex
                            ? 'border-primary-500 ring-2 ring-primary-200'
                            : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${bus.name} thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Bus Details Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-md p-4 sm:p-6"
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                      {bus.name}
                    </h1>
                    <p className="text-lg sm:text-2xl md:text-3xl font-bold text-primary-500 whitespace-nowrap">
                      {bus.price}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-500 flex items-center text-xs sm:text-sm">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                      {bus.location}
                    </p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${conditionColors[bus.condition]}`}>
                      {bus.condition}
                    </span>
                  </div>
                </div>

                {/* Quick Specs - Clean minimal grid */}
                <div className="grid grid-cols-4 border border-gray-200 rounded-lg overflow-hidden mb-4 sm:mb-6">
                  <div className="text-center py-3 border-r border-gray-200">
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{bus.year}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 uppercase">Year</p>
                  </div>
                  <div className="text-center py-3 border-r border-gray-200">
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{bus.fuelType}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 uppercase">Fuel</p>
                  </div>
                  <div className="text-center py-3 border-r border-gray-200">
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{bus.seatingCapacity}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 uppercase">Seats</p>
                  </div>
                  <div className="text-center py-3">
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{bus.transmission}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 uppercase">Trans</p>
                  </div>
                </div>

                {/* Features */}
                {bus.features && bus.features.length > 0 && (
                  <div className="mb-4 sm:mb-6">
                    <h2 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">Features</h2>
                    <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2">
                      {bus.features.map((feature, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center justify-center gap-1 px-2 py-1.5 sm:px-3 sm:py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-[11px] sm:text-sm text-center"
                        >
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-green-500 flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Description</h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{bus.description}</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Inquiry Form */}
            <div className="lg:col-span-1 order-2" ref={enquiryFormRef}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-md p-4 sm:p-6 lg:sticky lg:top-24"
              >
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Interested in this bus?</h2>
                <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6">Fill the form below and we will get back to you</p>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-green-50 border border-green-200 rounded-xl text-center"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-green-800 mb-2">Thank You!</h3>
                    <p className="text-green-600">We will reach you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3 sm:space-y-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-2.5 sm:py-3 text-sm sm:text-base font-semibold"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Enquiry
                    </Button>
                  </form>
                )}

                {/* Price Card */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm sm:text-base text-gray-500">Listed Price</span>
                    <span className="text-xl sm:text-2xl font-bold text-primary-500">{bus.price}</span>
                  </div>
                  <p className="text-xs text-gray-400">Price is negotiable. Contact us for best deal.</p>
                </div>

                {/* Seller Info */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm sm:text-base text-gray-900">{bus.seller.name}</p>
                      <p className="text-xs sm:text-sm text-gray-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {bus.seller.location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom CTA Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 sm:p-4 lg:hidden z-50 safe-area-inset-bottom">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">{bus.price}</p>
              <p className="text-xs text-gray-500">Negotiable</p>
            </div>
            <button
              onClick={scrollToEnquiry}
              className="flex items-center justify-center gap-2 px-5 sm:px-6 h-11 sm:h-12 bg-primary-500 rounded-lg text-white font-semibold text-sm sm:text-base whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              Enquire
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BusDetailPage;
