
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [{
    name: 'Vikram Singh',
    role: 'Founder & CEO',
    bio: 'With over 20 years in the automotive industry, Vikram founded Motor Mandi to bridge the gap between bus sellers and buyers across India.',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36'
  }, {
    name: 'Priya Sharma',
    role: 'Head of Verification',
    bio: 'Priya leads our inspection team, ensuring every vehicle listed meets our strict quality standards for safety and performance.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956'
  }, {
    name: 'Rahul Verma',
    role: 'Customer Success',
    bio: 'Rahul and his team are dedicated to helping you find the perfect vehicle and guiding you through the documentation process.',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5'
  }];

  return (
    <>
      <Helmet>
        <title>About Us - Motor Mandi</title>
        <meta name="description" content="Learn about Motor Mandi, India's leading marketplace for second-hand buses." />
      </Helmet>

      <div className="bg-white">
        <header className="bg-red-600 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-5xl font-bold tracking-tight text-white mb-4"
            >
              Our Mission
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }} 
              className="mt-4 text-lg text-red-100 max-w-3xl mx-auto"
            >
              To revolutionize the Indian commercial vehicle market by providing a transparent, secure, and efficient platform for buying and selling buses.
            </motion.p>
          </div>
        </header>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <img className="rounded-2xl w-full h-full object-cover aspect-[4/3] shadow-xl" alt="Bus depot" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                <h2 className="text-4xl font-bold text-gray-900">Driving India Forward</h2>
                <p className="mt-4 text-lg text-gray-600">
                  Motor Mandi was born from a simple observation: the second-hand bus market was fragmented and lacked transparency. Buyers struggled to find reliable vehicles, while sellers had limited reach.
                </p>
                <p className="mt-4 text-lg text-gray-600">
                  We verify every listing, offer secure transaction support, and connect you with trusted partners for financing and insurance. Whether you're a fleet operator or a private owner, Motor Mandi is your partner in progress.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-900">Meet the Team</h2>
              <p className="mt-4 text-lg text-gray-600">The experts driving our vision.</p>
            </div>
            <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member, index) => (
                <motion.div 
                  key={member.name} 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.6, delay: index * 0.1 }} 
                  className="text-center bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <img className="mx-auto h-40 w-40 rounded-full object-cover border-4 border-red-50" src={member.image} alt={`Portrait of ${member.name}`} />
                  <h3 className="mt-6 text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-red-600 font-medium">{member.role}</p>
                  <p className="mt-2 text-gray-500 max-w-xs mx-auto text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900">Join Our Network</h2>
            <p className="mt-4 text-lg text-gray-600">
              Ready to upgrade your fleet or sell your vehicle? Join thousands of satisfied customers on Motor Mandi today.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link to="/buses">
                <Button className="bg-red-600 text-white hover:bg-red-700 rounded-full px-8 py-3 font-semibold">
                  Browse Buses
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="rounded-full px-8 py-3 border-red-600 text-red-600 hover:bg-red-50">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
