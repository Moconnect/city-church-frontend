// components/EventsSection.tsx
import React from 'react';
import { motion } from 'framer-motion';

interface Event {
  date: string;
  title: string;
  description: string;
}

const EventsSection = () => {
  const events: Event[] = [
    {
      date: 'Jan 25, 2026',
      title: 'Community Dinner',
      description: 'Join us for fellowship and a shared meal'
    },
    {
      date: 'Feb 2, 2026',
      title: 'Baptism Sunday',
      description: 'Celebrating new beginnings in faith'
    },
    {
      date: 'Feb 14, 2026',
      title: 'Valentine\'s Family Night',
      description: 'Fun activities for the whole family'
    }
  ];

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4b1d16] mb-6">Upcoming Events</h2>
          <p className="text-xl text-[#4b1d16]/80">
            Connect with our community through these special gatherings and activities.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-3xl p-6 shadow-sm border border-[#b2e0f3]/30 hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div className="text-[#ffc2ca] font-bold text-lg mb-3">{event.date}</div>
              <h3 className="text-xl font-serif font-bold text-[#4b1d16] mb-2">{event.title}</h3>
              <p className="text-[#4b1d16]/80 text-sm">{event.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;