import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax effect simulation via fixed attachment if desired, but cover works best for aesthetics here */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2940&auto=format&fit=crop")',
          filter: 'brightness(0.4) contrast(1.1)' 
        }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-t from-canlis-dark via-transparent to-canlis-dark/40 z-0"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-canlis-gold text-sm md:text-base font-sans tracking-[0.3em] uppercase mb-6 animate-[fadeIn_1s_ease-in]">
          Est. 1950 &bull; Seattle
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-wide mb-8 animate-[fadeInUp_1s_ease-out_0.3s_both]">
          CANLIS
        </h1>
        <p className="text-gray-300 font-serif text-xl md:text-2xl italic max-w-2xl mx-auto leading-relaxed animate-[fadeInUp_1s_ease-out_0.6s_both]">
          "The opportunity to meet and serve you is one we don’t take lightly."
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50 hover:opacity-100 transition-opacity">
        <a href="#intro" aria-label="Scroll down">
          <ChevronDown className="text-white w-8 h-8" strokeWidth={1} />
        </a>
      </div>
    </section>
  );
};

export default Hero;