import React, { useEffect } from 'react';

const History: React.FC = () => {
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
    <section id="history" className="bg-canlis-dark pt-32 pb-24 text-gray-300">
        <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12">
            
            {/* Header Quote */}
            <div className="text-center mb-32 fade-in-section max-w-5xl mx-auto">
                <span className="text-canlis-gold font-sans text-xs tracking-[0.3em] uppercase block mb-6">Since 1950</span>
                <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
                    Every family has <br/><span className="italic text-gray-400">its story.</span>
                </h1>
                <p className="text-2xl md:text-3xl font-serif text-canlis-gold leading-relaxed">
                    "Ours starts with a runaway."
                </p>
            </div>

            {/* GENERATION 1 */}
            <div className="mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-4 mb-16 fade-in-section">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-2">First Generation</h2>
                        <p className="font-serif italic text-gray-500 text-lg">Words by Mark Canlis</p>
                    </div>
                    <span className="text-canlis-gold font-sans text-xs tracking-widest uppercase">1950 - 1977 &bull; Peter Canlis</span>
                </div>

                {/* Gen 1 Block 1: Text Left, Image Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 fade-in-section">
                    <div className="prose prose-invert max-w-2xl prose-p:font-light prose-p:leading-loose prose-p:text-gray-300 prose-lg">
                        <p className="drop-cap">
                            Family lore has it that as a very young man, Nicholas Kanlis swam five miles from the island of Lesvos, Greece to the shores of Turkey. Then he hitchhiked his way to the Mena House Hotel in Cairo where he met Teddy Roosevelt and signed on as a cook for the Smithsonian–Roosevelt African Expedition. Eventually, Nick would reach American shores, clearing immigration with an Egyptian passport and settling down in Stockton, California.
                        </p>
                        <p>
                            Together with our great grandmother, they opened the first-generation Canlis restaurant in 1910. A family cafe they named The Food Palace and Fish Grotto. It was heart and sweat and hope. The untamed west and the streets of Stockton raised our grandfather, Peter Canlis.
                        </p>
                    </div>
                    <div className="relative h-[600px] w-full">
                        <img 
                            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
                            alt="Coastal Beginnings" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute -bottom-6 -left-6 bg-canlis-dark p-6 border border-white/10 hidden md:block z-10">
                            <p className="font-serif italic text-xl text-white">"A vision too grand."</p>
                        </div>
                    </div>
                </div>

                {/* Gen 1 Block 2: Image Left, Text Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center fade-in-section">
                     <div className="order-2 lg:order-1 relative h-[600px] w-full">
                        <img 
                            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
                            alt="The Original Restaurant Design" 
                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
                        />
                    </div>
                    <div className="order-1 lg:order-2 prose prose-invert max-w-2xl prose-p:font-light prose-p:leading-loose prose-p:text-gray-300 prose-lg lg:pl-12">
                        <p>
                            In 1950, Peter Canlis moved to Seattle. Borrowing all he could, he sought to build a restaurant in the heart of the city, but as an outsider he could not break in. Famed restaurateur Walter Clark offered a piece of land “way outside the city.” Peter's answer became legend: <span className="text-white font-normal">“If it’s within a dollar’s cab ride of downtown, they'll come.”</span>
                        </p>
                        <p>
                            Peter drew from what he could: his mother’s recipes, Japanese hospitality, and the soul-warming embrace of Hawaii. He hired architect Roland Terry to build a restaurant that felt like a home. He bet on upstart Northwest artists. He snuck fresh fish from Hawaii on Pan Am flights.
                        </p>
                        <p>
                            Seattle fell for the restaurant and overnight, Europe’s 200-year, influential grip on American fine dining was under legitimate siege.
                        </p>
                    </div>
                </div>
            </div>

            {/* GENERATION 2 */}
            <div className="mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-4 mb-16 fade-in-section">
                    <h2 className="text-4xl md:text-5xl font-serif text-white">Second Generation</h2>
                    <span className="text-canlis-gold font-sans text-xs tracking-widest uppercase">1977 - 2007 &bull; Chris & Alice Canlis</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 fade-in-section">
                    <div className="space-y-6 max-w-2xl">
                        <p className="font-light leading-loose text-lg">
                            In 1977, Peter Canlis died of cancer. The soul of our company passed away with its founder. Wary of the repercussions of restaurant life on a family, mom and dad were reluctant restaurateurs. Our board of directors even advised they sell the company. 
                        </p>
                        <p className="font-light leading-loose text-lg">
                            Instead, our parents shepherded Canlis for 30 years, choosing family first. They shrank the business to focus on their marriage and their children. They practiced a kind of hospitality that would transcend the restaurant business. Hospitality, they’d say, is more than caring for someone. It’s a certain kind of turning towards “the other.”
                        </p>
                         <blockquote className="border-l-4 border-canlis-gold pl-6 py-4 my-8">
                            <p className="text-2xl font-serif italic text-white leading-normal">
                                "We fundamentally need one another, and we were made for relationship."
                            </p>
                        </blockquote>
                    </div>
                    <div className="relative h-[600px]">
                        <div className="absolute inset-0 bg-white/5 transform rotate-3"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
                            alt="Family Atmosphere" 
                            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>
                </div>
            </div>

            {/* GENERATION 3 */}
            <div className="mb-24">
                <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-4 mb-16 fade-in-section">
                    <h2 className="text-4xl md:text-5xl font-serif text-white">Third Generation</h2>
                    <span className="text-canlis-gold font-sans text-xs tracking-widest uppercase">2007 - Present &bull; Mark & Brian Canlis</span>
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start fade-in-section">
                    <div className="md:col-span-5 relative h-[600px]">
                        <img 
                            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                            alt="Modern Hands" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="md:col-span-7 md:pl-16 pt-12">
                        <p className="text-3xl md:text-5xl font-serif italic text-white mb-10 leading-tight">
                            "We took it, and it was like, <span className="text-canlis-gold">oh no...now what?</span>"
                        </p>
                        <div className="space-y-8 font-light leading-loose text-gray-300 text-lg max-w-3xl">
                            <p>
                                In 2007, my brother and I officially took over. Since then we’ve worked towards one goal: to live out and grow the idea that more often than not, it’s worth putting other people first.
                            </p>
                            <p>
                                We’ve sought to understand what turning towards one another really looks like. It has endured three generations, seven decades, and now a worldwide pandemic. Food & Wine Magazine once called Canlis “one of the 40 most important restaurants in the past 40 years.”
                            </p>
                            <p>
                                Once, this guest called and left a message saying I had really nice hands. Here’s the thing, praise comes in all forms. But the voice we trust most is that one inside calling us to love on our neighbors and serve them a really nice meal.
                            </p>
                            <p className="text-white font-serif text-2xl pt-6">
                                Most nights, we’ll be right here, waiting to do just that.
                            </p>
                        </div>
                    </div>
                 </div>
            </div>

        </div>
    </section>
  );
};

export default History;