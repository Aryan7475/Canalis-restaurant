import React, { useEffect } from 'react';

const PrivateDining: React.FC = () => {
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
    <section id="private" className="py-24 bg-canlis-dark relative">
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-4">Gatherings</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-5">Private Dining</h3>
          <p className="text-gray-400 font-light max-w-xl mx-auto text-lg leading-relaxed">
             From the Penthouse with its baby grand piano to the Executive Room, 
             our private suites offer the most exclusive views in Seattle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden h-[500px] lg:h-[700px] fade-in-section">
                <img 
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2940&auto=format&fit=crop" 
                    alt="The Penthouse" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 flex flex-col justify-end p-8 md:p-12">
                    <h4 className="text-4xl font-serif text-white mb-2">The Penthouse</h4>
                    <p className="text-gray-300 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                        1500 sq ft &bull; Private Bar &bull; Panoramic Views &bull; Up to 80 Guests
                    </p>
                </div>
            </div>

            <div className="relative group overflow-hidden h-[500px] lg:h-[700px] fade-in-section delay-100">
                <img 
                    src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2938&auto=format&fit=crop" 
                    alt="Camp Canlis" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 flex flex-col justify-end p-8 md:p-12">
                    <h4 className="text-4xl font-serif text-white mb-2">Camp Canlis</h4>
                    <p className="text-gray-300 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                        Summer Pop-up &bull; Outdoor Smokehouse &bull; Yurts &bull; Casual Fare
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateDining;