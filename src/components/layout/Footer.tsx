// components/Footer.tsx

import { MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#faf8f7] border-t border-[#b2e0f3]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#4b1d16] mb-4">City Church</h3>
            <p className="text-[#4b1d16]/80 mb-4">
              A place where faith, community, and hope come together.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-[#4b1d16] mb-4">Contact Us</h4>
            <div className="space-y-2 text-[#4b1d16]/80">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>123 Faith Street, Cityville</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Sunday: 9AM & 11AM</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-[#4b1d16] mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['About', 'Services', 'Events', 'Community'].map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-[#4b1d16]/80 hover:text-[#4b1d16] transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#b2e0f3]/30 mt-12 pt-8 text-center text-[#4b1d16]/60">
          <p>&copy; 2026 City Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
