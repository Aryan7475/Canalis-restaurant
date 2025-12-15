import React, { useEffect } from 'react';
import Hero from './Hero';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  // Simple intersection observer for this component
  useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { threshold: 0.1 });
  
      const fadeElements = document.querySelectorAll('.fade-in-section');
      fadeElements.forEach(el => observer.observe(el));
  
      return () => observer.disconnect();
    }, []);

  return (
    <>
      <Hero />
      <div id="intro" className="py-24 bg-canlis-dark text-center px-6">
        <p className="text-canlis-sand/80 font-serif text-2xl md:text-4xl max-w-4xl mx-auto leading-relaxed fade-in-section">
          "For over 74 years, we’ve been trying to answer one question: 
          <br className="hidden md:block" />
          <span className="text-canlis-gold italic mt-6 block">What does it look like to turn a restaurant into a home?</span>"
        </p>
      </div>

      {/* Teaser Grid */}
      <section className="bg-canlis-dark pb-24 px-6 md:px-12">
        <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Menu Teaser */}
            <Link to="/menu" className="group relative h-[450px] overflow-hidden block fade-in-section">
                <img 
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                    alt="Cuisine" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-serif text-white mb-3 italic">The Cuisine</h3>
                    <p className="text-xs font-sans tracking-widest text-canlis-gold uppercase flex items-center">
                        View Menu <ArrowRight size={14} className="ml-2" />
                    </p>
                </div>
            </Link>

            {/* Story Teaser */}
            <Link to="/story" className="group relative h-[450px] overflow-hidden block fade-in-section delay-100">
                <img 
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop" 
                    alt="Architecture" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-serif text-white mb-3 italic">Our Story</h3>
                    <p className="text-xs font-sans tracking-widest text-canlis-gold uppercase flex items-center">
                        Read History <ArrowRight size={14} className="ml-2" />
                    </p>
                </div>
            </Link>

            {/* Wine Teaser */}
            <Link to="/wine" className="group relative h-[450px] overflow-hidden block fade-in-section delay-200">
                <img 
                    src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop" 
                    alt="Wine" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-serif text-white mb-3 italic">Wine & Spirits</h3>
                    <p className="text-xs font-sans tracking-widest text-canlis-gold uppercase flex items-center">
                        Explore <ArrowRight size={14} className="ml-2" />
                    </p>
                </div>
            </Link>
        </div>
      </section>
    </>
  );
};

export default Home;