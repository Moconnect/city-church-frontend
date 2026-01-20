// components/AboutSection.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4b1d16] mb-6">About Our Church</h2>
          <p className="text-xl text-[#4b1d16]/80 max-w-3xl mx-auto">
            We are a loving community dedicated to serving God and each other through worship, fellowship, and service.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="bg-white rounded-3xl p-8 shadow-sm border border-[#b2e0f3]/50"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif font-bold text-[#4b1d16] mb-4">Our Mission</h3>
            <p className="text-[#4b1d16]/80 leading-relaxed mb-6">
              To create a welcoming environment where people can encounter God, grow in their faith, and serve others with love and compassion.
            </p>
            <div className="flex items-center space-x-3">
              <Heart className="w-6 h-6 text-[#ffc2ca]" />
              <span className="text-[#4b1d16] font-medium">Faith • Community • Service</span>
            </div>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-3xl p-8 shadow-sm border border-[#c6e9f4]/50"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif font-bold text-[#4b1d16] mb-4">Our Values</h3>
            <ul className="space-y-3 text-[#4b1d16]/80">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#ffc2ca] rounded-full mt-2 flex-shrink-0"></div>
                <span>Authentic worship and prayer</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#ffc2ca] rounded-full mt-2 flex-shrink-0"></div>
                <span>Biblical teaching and discipleship</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#ffc2ca] rounded-full mt-2 flex-shrink-0"></div>
                <span>Compassionate outreach and service</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#ffc2ca] rounded-full mt-2 flex-shrink-0"></div>
                <span>Inclusive and welcoming community</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;