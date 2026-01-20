
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, IndianRupee, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const featuredBuses = [
    {
      id: 1,
      name: 'Ashok Leyland',
      image: '/buses-images/bus-1 (1).jpeg',
      price: '₹18,00,000',
      year: 2017,
      location: 'UP Passing'
    },
    {
      id: 2,
      name: 'Ashok Leyland',
      image: '/buses-images/bus-2 (1).jpeg',
      price: '₹19,00,000',
      year: 2018,
      location: 'UP Passing'
    }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'Verified Listings',
      description: 'Every bus listing is verified by our team to ensure authenticity and accurate information.'
    },
    {
      icon: IndianRupee,
      title: 'Best Prices',
      description: 'Get competitive prices with transparent pricing. No hidden charges, no middlemen.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our dedicated support team is available round the clock to help you with any queries.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Motor Mandi - India's Trusted Second-Hand Bus Marketplace</title>
        <meta name="description" content="Find quality second-hand buses for sale across India. Browse verified listings of luxury coaches, tourist buses, and commercial vehicles from trusted sellers." />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="bg-primary-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
                  India's Trusted Bus Marketplace
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Find Your Perfect{' '}
                  <span className="text-white/90">Bus</span> Today
                </h1>
                <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Discover thousands of verified second-hand buses from trusted sellers
                  across India. Whether you need a school bus, luxury coach, or city
                  transport - we've got you covered.
                </p>
                <div className="flex flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                  <Link to="/buses">
                    <Button className="bg-white text-primary-500 hover:bg-gray-100 rounded-lg px-4 sm:px-8 py-5 sm:py-6 text-sm sm:text-base shadow-lg font-bold">
                      Browse Buses
                      <ArrowRight className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                    </Button>
                  </Link>
                  <Link to="/sell-your-bus">
                    <Button variant="outline" className="bg-transparent text-white border-2 border-white hover:bg-white/10 rounded-lg px-4 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold">
                      Sell Your Bus
                    </Button>
                  </Link>
                </div>
              </motion.div>

              {/* Right Content - Image Grid */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src="/buses-images/bus-1 (1).jpeg"
                        alt="Bus Image 1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src="/buses-images/bus-1 (2).jpeg"
                        alt="Bus Image 2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src="/buses-images/bus-2 (1).jpeg"
                        alt="Bus Image 3"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src="/buses-images/bus-2 (2).jpeg"
                        alt="Bus Image 4"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Verified Sellers</p>
                      <p className="text-sm text-gray-500">100% Trusted</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Buses Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium mb-3">
                  Featured Listings
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Top Buses for Sale
                </h2>
                <p className="text-gray-600 mt-2">
                  Handpicked buses in excellent condition from trusted sellers
                </p>
              </motion.div>
              <Link
                to="/buses"
                className="mt-4 md:mt-0 inline-flex items-center text-primary-500 font-semibold hover:text-primary-600 transition-colors"
              >
                View All Buses
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBuses.map((bus, index) => (
                <Link to="/buses" key={bus.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(220, 38, 38, 0.15)' }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group border border-gray-100"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        alt={bus.name}
                        src={bus.image}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">{bus.name}</h3>
                      <p className="text-2xl font-bold text-primary-500 mb-2">{bus.price}</p>
                      <p className="text-sm text-gray-600">{bus.year} • {bus.location}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/buses">
                <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-lg px-8 py-6 font-semibold">
                  View All Buses
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary-500 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Find Your Perfect Bus?
              </h2>
              <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
                Browse through hundreds of verified listings and find the bus that
                fits your needs and budget. Start your search today!
              </p>
              <div className="flex flex-row justify-center gap-3 sm:gap-4">
                <Link to="/buses">
                  <Button className="bg-white text-primary-500 hover:bg-gray-100 rounded-lg px-4 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold">
                    Start Browsing
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 sm:ml-2" />
                  </Button>
                </Link>
                <Link to="/sell-your-bus">
                  <Button variant="outline" className="bg-transparent text-white border-2 border-white hover:bg-white/10 rounded-lg px-4 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold">
                    Sell Your Bus
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium mb-3">
                Simple Process
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                How Motor Mandi Works
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Search & Browse
                </h3>
                <p className="text-gray-600">
                  Use our powerful filters to find buses that match your requirements
                  - by location, price, condition, and more.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Connect with Seller
                </h3>
                <p className="text-gray-600">
                  Found your ideal bus? Contact the seller directly via phone or
                  WhatsApp to discuss details and schedule a viewing.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Close the Deal
                </h3>
                <p className="text-gray-600">
                  Inspect the bus, negotiate the price, and complete the purchase.
                  We're here to help at every step!
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
