
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const Shop = () => {
  return (
    <>
      <Helmet>
        <title>Shop Accessories - Motor Mandi</title>
        <meta name="description" content="Coming soon - bus accessories and parts." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center text-center py-20"
          >
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">Coming Soon</h1>
            <p className="text-xl text-gray-600 max-w-md">
              We are coming with accessories soon. Stay tuned!
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Shop;
