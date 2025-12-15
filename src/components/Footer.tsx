import React from 'react';
import { Phone, MapPin, ExternalLink, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 border-t border-white/10" id="reservations">
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          <div className="space-y-6">
            <h5 className="font-serif text-2xl tracking-wide">CANLIS</h5>
            <div className="space-y-4 text-sm text-gray-400 font-light">
              <a href="https://maps.google.com/?q=2576+Aurora+Ave+N+Seattle+WA" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start hover:text-canlis-gold transition-colors">
                <MapPin size={18} className="mr-3" />
                2576 Aurora Ave N, Seattle, WA 98109
              </a>
              <a href="tel:2062833313" className="flex items-center justify-center md:justify-start hover:text-canlis-gold transition-colors">
                <Phone size={18} className="mr-3" />
                (206) 283-3313
              </a>
              <a href="https://canlis.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start hover:text-canlis-gold transition-colors">
                <ExternalLink size={18} className="mr-3" />
                canlis.com
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <button className="bg-canlis-gold text-canlis-dark font-sans text-xs font-bold tracking-[0.2em] uppercase px-8 py-4 hover:bg-white transition-colors duration-300">
                Book a Reservation
            </button>
            <p className="mt-6 text-xs text-gray-500 italic">
                Reservations released one month in advance.
            </p>
          </div>

          <div className="md:text-right space-y-6">
             <h6 className="text-xs font-sans tracking-[0.2em] uppercase text-gray-500">Social</h6>
             <div className="flex justify-center md:justify-end space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
             </div>
             <p className="text-xs text-gray-600 pt-4">
                &copy; {new Date().getFullYear()} Canlis. Family owned since 1950.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;