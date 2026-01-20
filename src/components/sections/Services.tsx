// components/ServicesSection.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Music, BookOpen, Users } from 'lucide-react';

interface Service {
  day: string;
  time: string;
  type: string;
  icon: React.ReactNode;
}

const ServicesSection = () => {
  const services: Service[] = [
    {
      day: 'Sunday',
      time: '9:00 AM & 11:00 AM',
      type: 'Worship Service',
      icon: <Music className="w-6 h-6" />
    },
    {
      day: 'Wednesday',
      time: '7:00 PM',
      type: 'Bible Study',
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      day: 'Friday',
      time: '6:30 PM',
      type: 'Youth Group',
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4b1d16] mb-6">Worship Services</h2>
          <p className="text-xl text-[#4b1d16]/80">
            Join us as we gather to worship, learn, and grow together in faith.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-[#faf8f7] rounded-3xl p-8 text-center hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-[#ffc2ca] mb-4 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#4b1d16] mb-2">{service.day}</h3>
              <div className="flex items-center justify-center space-x-2 text-[#4b1d16]/80 mb-3">
                <Clock className="w-4 h-4" />
                <span>{service.time}</span>
              </div>
              <p className="text-[#4b1d16]/80">{service.type}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;