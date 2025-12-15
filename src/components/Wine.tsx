import React, { useEffect } from 'react';
import { Download, Wine as WineIcon, Music, GlassWater } from 'lucide-react';

const Wine: React.FC = () => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

  return (
    <div className="bg-canlis-dark min-h-screen pt-32 pb-24 text-gray-300">
      
      {/* Header */}
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12 text-center mb-24 fade-in-section">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Wine & Spirits</h1>
        <p className="text-xl md:text-3xl text-canlis-gold font-serif italic mb-8">
            "One of the best wine lists in the world."
        </p>
        <p className="max-w-xl mx-auto text-xs font-sans tracking-widest text-gray-500 uppercase">
             Est. 1950 &bull; 2,500+ Selections &bull; Grand Award Winner
        </p>
      </div>

      {/* Awards & History Section */}
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center mb-32 fade-in-section">
        <div className="order-2 lg:order-1 relative h-[600px] lg:h-[800px] overflow-hidden">
            <img 
                src="https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=2070&auto=format&fit=crop" 
                alt="Sommelier Pouring" 
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 border border-white/5 m-4 pointer-events-none"></div>
        </div>
        <div className="order-1 lg:order-2 space-y-8 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif text-white">Awards & History</h2>
            <p className="font-light leading-loose text-lg">
                Canlis became a world-class wine destination in 1997, the first year of its 28 consecutive Wine Spectator Magazine Grand Awards. The restaurant is one of a handful in the world to be trusted with the honor for that length of time. In 2017, our wine program took home the James Beard award for Outstanding Wine Program.
            </p>
            <p className="font-light leading-loose text-lg">
                Since then, it has helped train four Master Sommeliers and nine advanced sommeliers. We’ve routinely played hosts to the best winemakers and wineries in the world, like Château Latour, Grace Family, Penfolds, Cayuse, Piero Antinori, Angelo Gaja and Maria López de Heredia.
            </p>
            <div className="pt-6 border-t border-white/10">
                <p className="text-canlis-gold italic font-serif text-xl leading-relaxed">
                    "What distinguishes the Canlis wine program... is their singular ability to relate to other people, particularly those who just like to enjoy a bottle with dinner, and then move on."
                </p>
            </div>
        </div>
      </div>

      {/* The Philosophy & PDF */}
      <div className="bg-canlis-charcoal py-24 mb-32 fade-in-section">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <WineIcon size={32} className="text-canlis-gold mx-auto mb-6" />
            <p className="text-xl font-light leading-relaxed mb-12">
                The wine program at Canlis is founded on a team of educated wine professionals, the highest quality amenities, and the warm and reputable service for which Canlis is famous. There is also one very juicy wine list. We look forward to sharing the world of wine with you.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
                 <button className="flex items-center justify-center border border-canlis-gold text-canlis-gold px-8 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:bg-canlis-gold hover:text-canlis-dark transition-colors">
                    <Download size={16} className="mr-3" /> Download Wine List
                 </button>
            </div>
            <p className="text-xs text-gray-500 mt-6 italic">
                Or skip it all together and let us do the work of finding the right wine for your evening.
            </p>
        </div>
      </div>

      {/* The Team & Policies Grid */}
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-32 fade-in-section">
            
            {/* Team */}
            <div>
                <h3 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-8 border-b border-white/10 pb-4">Our Team</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="bg-white/5 p-8 text-center group hover:bg-white/10 transition-colors">
                        <div className="w-16 h-16 rounded-full bg-gray-800 mx-auto mb-4 overflow-hidden">
                             {/* Placeholder for Headshot */}
                             <div className="w-full h-full bg-canlis-gold/20 flex items-center justify-center text-canlis-gold text-lg">AL</div>
                        </div>
                        <h4 className="text-white font-serif text-xl">Alexandra Lanoue</h4>
                        <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">Wine Director</p>
                    </div>
                    <div className="bg-white/5 p-8 text-center group hover:bg-white/10 transition-colors">
                        <div className="w-16 h-16 rounded-full bg-gray-800 mx-auto mb-4 overflow-hidden">
                             {/* Placeholder for Headshot */}
                             <div className="w-full h-full bg-canlis-gold/20 flex items-center justify-center text-canlis-gold text-lg">JC</div>
                        </div>
                        <h4 className="text-white font-serif text-xl">José Castillo</h4>
                        <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">Head Barman</p>
                    </div>
                </div>
            </div>

            {/* Corkage */}
            <div className="flex flex-col justify-center">
                <h3 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-8 border-b border-white/10 pb-4">Corkage Policy</h3>
                <div className="bg-canlis-charcoal p-10 border-l-2 border-canlis-gold h-full flex flex-col justify-center">
                    <GlassWater className="text-gray-400 mb-4" size={24} />
                    <p className="text-gray-300 font-light leading-relaxed text-lg">
                        We’re happy to open two 750ml bottles per reservation, for <span className="text-white font-serif italic">$50 per bottle</span>. 
                        We ask that the bottles not be on our list.
                    </p>
                </div>
            </div>
      </div>

      {/* The Lounge */}
      <div className="relative fade-in-section">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2070&auto=format&fit=crop")' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-canlis-dark via-canlis-dark/90 to-transparent"></div>
        
        <div className="relative max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12 py-32 grid grid-cols-1 md:grid-cols-2">
            <div className="space-y-8">
                <div className="flex items-center space-x-3 text-canlis-gold">
                    <Music size={20} />
                    <span className="text-xs tracking-[0.2em] uppercase">The Lounge</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                    Live piano nightly.<br/>Walk-ins welcome.
                </h2>
                <p className="font-light leading-relaxed text-gray-300 max-w-lg text-lg">
                    In 1949, Seattle lifted its ban on restaurants offering liquor and issued Canlis the first license to sell. With a live piano nightly and the best barman in town, a new era of the cocktail was born. Since then, as far as we’re concerned, it’s only gotten better.
                </p>
                <button className="text-white border-b border-canlis-gold pb-1 hover:text-canlis-gold transition-colors text-sm uppercase tracking-widest mt-4">
                    Download Lounge Menu
                </button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Wine;