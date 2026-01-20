// components/CommunitySection.tsx
import React from 'react';
import { motion } from 'framer-motion';

const CommunitySection = () => {
  const galleryImages = [
    'https://placehold.co/400x300/b2e0f3/4b1d16?text=Community+Gathering',
    'https://placehold.co/400x300/c6e9f4/4b1d16?text=Worship+Service',
    'https://placehold.co/400x300/ffc2ca/4b1d16?text=Youth+Ministry',
    'https://placehold.co/400x300/b2e0f3/4b1d16?text=Family+Event',
    'https://placehold.co/400x300/c6e9f4/4b1d16?text=Prayer+Circle',
    'https://placehold.co/400x300/ffc2ca/4b1d16?text=Community+Service'
  ];

  return (
    <section id="community" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4b1d16] mb-6">Our Community</h2>
          <p className="text-xl text-[#4b1d16]/80">
            See the faces and moments that make our church family so special.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div 
              key={index}
              className="aspect-square overflow-hidden rounded-3xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src={image} 
                alt={`Community moment ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;