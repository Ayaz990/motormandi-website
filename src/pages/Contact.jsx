
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Contact = () => {
  const { toast } = useToast();
  
  const contactInfo = [{
    icon: Mail,
    title: 'Email',
    content: 'support@motormandi.in',
    link: 'mailto:support@motormandi.in'
  }, {
    icon: Phone,
    title: 'Phone',
    content: '+91 800 123 4567',
    link: 'tel:+918001234567'
  }, {
    icon: MapPin,
    title: 'Location',
    content: 'New Delhi, India',
    link: '#'
  }];

  return (
    <>
      <Helmet>
        <title>Contact Us - Motor Mandi</title>
        <meta name="description" content="Get in touch with Motor Mandi support." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">Get in touch</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions about buying or selling? We're here to help.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.a 
                key={info.title} 
                href={info.link} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: index * 0.1 }} 
                className="flex flex-col items-center p-8 rounded-2xl bg-gray-50 hover:bg-red-50 hover:shadow-lg transition-all border border-transparent hover:border-red-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600 text-white mb-4">
                  <info.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600 text-center group-hover:text-red-700">{info.content}</p>
              </motion.a>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="col-span-1 lg:col-span-2">
            <img className="w-full h-[400px] object-cover rounded-2xl shadow-xl" alt="Contact support team" src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=1200&q=80" />
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
