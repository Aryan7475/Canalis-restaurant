import React, { useState, useEffect } from 'react';
import { MENU_ITEMS, FLAVOR_PROFILE } from '../constants';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  PolarRadiusAxis
} from 'recharts';

const Cuisine: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'First' | 'Second' | 'Dessert'>('First');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });
    
    // Select elements within this component to observe
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="py-24 bg-canlis-dark relative">
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        
        {/* Left Column: Philosophy & Chart */}
        <div className="space-y-12 fade-in-section">
          <div>
            <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">The Cuisine</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">New American, <br/>Pacific Northwest</h3>
            <p className="text-gray-400 font-light leading-relaxed text-lg max-w-xl">
              A multi-course tasting menu that reflects the season, the region, and our history. 
              We blend mid-century Japanese hospitality with contemporary techniques, celebrating 
              the bounty of the Cascades and the Pacific Ocean.
            </p>
          </div>

          {/* Visualizing the "Experience" - Using Recharts */}
          <div className="w-full h-[350px] md:h-[400px] border border-white/5 bg-white/5 rounded-sm p-6 relative overflow-hidden max-w-xl">
            <h4 className="absolute top-6 left-6 text-xs font-sans tracking-widest text-gray-500 uppercase z-10">Experience Profile</h4>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={FLAVOR_PROFILE}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#9ca3af', fontSize: 11, fontFamily: 'Montserrat' }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Canlis"
                  dataKey="A"
                  stroke="#d4af37"
                  strokeWidth={2}
                  fill="#d4af37"
                  fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Interactive Menu */}
        <div className="fade-in-section">
          <div className="flex space-x-10 border-b border-white/10 mb-10 pb-4">
            {['First', 'Second', 'Dessert'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`text-sm tracking-[0.2em] uppercase transition-colors duration-300 pb-2 relative ${
                  activeCategory === cat ? 'text-canlis-gold' : 'text-gray-500 hover:text-white'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute bottom-[-17px] left-0 w-full h-[2px] bg-canlis-gold"></span>
                )}
              </button>
            ))}
          </div>

          <div className="space-y-10 min-h-[400px] max-w-xl">
            {MENU_ITEMS.filter(item => item.category === activeCategory).map((item) => (
              <div key={item.id} className="group cursor-default">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-2xl font-serif text-canlis-sand group-hover:text-white transition-colors">
                    {item.name}
                  </h4>
                  {item.price && <span className="text-canlis-gold font-sans text-sm">${item.price}</span>}
                </div>
                <p className="text-gray-500 font-light italic text-base md:text-lg group-hover:text-gray-400 transition-colors">
                  {item.description}
                </p>
              </div>
            ))}
            
            {activeCategory === 'First' && (
              <div className="mt-12 pt-8 border-t border-white/10">
                 <h4 className="text-xl font-serif text-canlis-gold mb-2">The Canlis Salad</h4>
                 <p className="text-gray-500 font-light italic text-base">Prepared tableside. Bacon, mint, romano, oregano, garlic, lemon. +$20</p>
              </div>
            )}
          </div>
          
          <div className="mt-10 text-right max-w-xl">
             <span className="text-xs text-gray-600 tracking-widest uppercase block">Tasting Menu &bull; $180 per person</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cuisine;