
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Upload, CheckCircle } from 'lucide-react';

const SellYourBus = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    busName: '',
    year: '',
    mileage: '',
    condition: 'Good',
    price: '',
    transmission: 'Manual',
    fuelType: 'Diesel',
    seatingCapacity: '',
    location: '',
    description: '',
    sellerName: '',
    sellerPhone: '',
    sellerEmail: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simple validation simulation
    if (!formData.busName || !formData.price || !formData.sellerPhone) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Fire webhook for sell enquiry
      await fetch('https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjcwNTZjMDYzNDA0MzQ1MjY4NTUzZDUxMzMi_pc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'sell_enquiry',
          name: formData.sellerName,
          number: formData.sellerPhone
        }),
      });

      toast({
        title: "Success!",
        description: "We will reach you soon.",
      });

      // Reset form
      setFormData({
        busName: '',
        year: '',
        mileage: '',
        condition: 'Good',
        price: '',
        transmission: 'Manual',
        fuelType: 'Diesel',
        seatingCapacity: '',
        location: '',
        description: '',
        sellerName: '',
        sellerPhone: '',
        sellerEmail: ''
      });
    } catch (error) {
      console.error('Webhook error:', error);
      toast({
        title: "Success!",
        description: "We will reach you soon.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>Sell Your Bus - Motor Mandi</title>
        <meta name="description" content="List your bus for sale on Motor Mandi. Reach thousands of buyers across India." />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="bg-red-600 px-8 py-6">
              <h1 className="text-2xl font-bold text-white">Sell Your Bus</h1>
              <p className="text-red-100 mt-1">Fill in the details below to list your vehicle</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Vehicle Information */}
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                  Vehicle Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bus Name / Model *</label>
                    <input
                      type="text"
                      name="busName"
                      value={formData.busName}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                      placeholder="e.g. Tata Starbus Ultra 2019"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Year of Manufacture *</label>
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      required
                      min="1990"
                      max="2026"
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mileage (km) *</label>
                    <input
                      type="number"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none bg-white"
                    >
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                      <option value="Poor">Poor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Transmission</label>
                    <select
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none bg-white"
                    >
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
                    <select
                      name="fuelType"
                      value={formData.fuelType}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none bg-white"
                    >
                      <option value="Diesel">Diesel</option>
                      <option value="Petrol">Petrol</option>
                      <option value="CNG">CNG</option>
                      <option value="Electric">Electric</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Seating Capacity</label>
                    <input
                      type="number"
                      name="seatingCapacity"
                      value={formData.seatingCapacity}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                      placeholder="City, State"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="4"
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                      placeholder="Tell buyers about your bus..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Seller Information */}
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                  Seller Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="sellerName"
                      value={formData.sellerName}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="sellerPhone"
                      value={formData.sellerPhone}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      name="sellerEmail"
                      value={formData.sellerEmail}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg rounded-xl font-bold shadow-lg shadow-red-200"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">Processing...</span>
                  ) : (
                    <span className="flex items-center">
                      List My Bus <CheckCircle className="ml-2 w-5 h-5" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SellYourBus;
