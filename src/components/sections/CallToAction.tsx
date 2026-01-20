// components/CallToActionSection.tsx
import React from 'react';
import { motion } from 'framer-motion';

const CallToActionSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          className="bg-gradient-to-r from-[#ffc2ca] to-[#ffb8c1] rounded-3xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4b1d16] mb-6">
            Ready to Join Our Family?
          </h2>
          <p className="text-xl text-[#4b1d16]/90 mb-8 max-w-2xl mx-auto">
            Whether you're new to faith or looking for a spiritual home, you're welcome here.
          </p>
          <motion.button 
            className="bg-[#4b1d16] text-white px-12 py-4 rounded-full text-lg font-medium hover:bg-[#3a1711] transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Visit This Sunday
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToActionSection;