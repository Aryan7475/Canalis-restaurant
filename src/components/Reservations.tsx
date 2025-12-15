import React, { useEffect } from 'react';
import { ExternalLink, Mail } from 'lucide-react';

const Reservations: React.FC = () => {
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
    <div className="bg-canlis-dark min-h-screen pt-32 pb-24">
      {/* Container widened to match other pages, but content centered */}
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12">
        
        {/* Intro Section - Centered max-width for readability */}
        <div className="max-w-4xl mx-auto text-center mb-20 fade-in-section">
            <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-4">Get a table</h2>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8">Reservations</h1>
            <div className="text-gray-400 font-light text-lg leading-8 mb-10 max-w-2xl mx-auto">
                <p className="mb-4">
                    Canlis is open Tuesday - Saturday evenings at 5:00pm. 
                </p>
                <p>
                    We are currently booking through the month of January. Reservations for February 2026 will be released on December 1st at noon. (PDT).
                </p>
            </div>
            
            <a 
                href="https://www.exploretock.com/canlis" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-canlis-gold text-canlis-dark font-sans text-sm font-bold tracking-[0.2em] uppercase px-12 py-5 hover:bg-white transition-colors duration-300"
            >
                Reserve on Tock <ExternalLink size={16} className="ml-2" />
            </a>
        </div>

        {/* Policies Grid - Allowed to expand */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left fade-in-section mb-16 max-w-6xl mx-auto">
            
            {/* Food Allergies */}
            <div className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors md:col-span-2">
                <h3 className="text-canlis-gold font-serif text-2xl mb-4">Food Allergies</h3>
                <div className="text-gray-400 text-sm leading-7 space-y-4">
                    <p>
                        At Canlis, we understand and respect the importance of accommodating guests with food allergies or intolerances. While we take every precaution to honor dietary requirements and minimize the risk of cross-contact, we must inform you that our kitchen handles a wide variety of ingredients and despite our best efforts, we cannot guarantee that cross-contact with allergens has not occurred in our kitchen or before the ingredients arrived in our kitchen. We encourage guests with severe food allergies to exercise their discretion and inform our staff of their dietary needs. Our team will gladly provide information about the ingredients used in our dishes and offer alternative options whenever possible.
                    </p>
                    <p>
                        With this in mind, please be aware that consuming our food is done at your own risk, and Canlis cannot be held liable for any adverse reactions that may occur. The well-being of our staff and guests remains our highest priority–thank you for helping us do this well.
                    </p>
                </div>
            </div>

            {/* Specific Requests */}
            <div className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-canlis-gold font-serif text-xl mb-4">Specific Dietary Requests</h3>
                <p className="text-gray-400 text-sm leading-7">
                    We are pleased to offer modifications for vegetarian, vegan, dairy-free, and gluten-free diets. Please note, however, that alliums, salt, sugar, and vinegar are integral to our menu and cannot be removed. Requests to avoid these ingredients may result in the omission of certain courses.
                </p>
            </div>

            {/* Attire */}
            <div className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-canlis-gold font-serif text-xl mb-4">Attire</h3>
                <p className="text-gray-400 text-sm leading-7">
                    We’re a very dressy restaurant. We recommend a suit or sport coat for men, and ask that no T-shirts, shorts, hats, or casual attire of any kind be worn. At Canlis you can’t be overdressed, so go big, look good and have fun with it!
                </p>
            </div>

            {/* Children */}
            <div className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-canlis-gold font-serif text-xl mb-4">Children</h3>
                <p className="text-gray-400 text-sm leading-7">
                    All ages are welcome in our dining room but we ask that children be prepared for a lengthy dining experience. We do not allow tablets or phones to entertain children at the table and we will request devices used in this manner to be turned off. Dining as a family is a part of the fabric of this place, but it is an art best practiced long before your reservation. For the communal sake of our dining room please choose wisely.
                </p>
            </div>

            {/* Cancellations */}
            <div className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-canlis-gold font-serif text-xl mb-4">Cancellations</h3>
                <p className="text-gray-400 text-sm leading-7">
                    If you need to cancel a reservation for any reason you may do so forty-eight hours in advance and we will issue a full refund of your deposit. The reservation becomes non-refundable two days prior to your booking. Reservations changing to a smaller party size do not receive a refunded deposit. To recoup the deposit for a reservation decreasing in size you may cancel the reservation outside the 48-hour window and rebook a smaller table if one is available. We cannot make exceptions for COVID-19 diagnoses.
                </p>
            </div>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-10 border-t border-white/10 fade-in-section">
            <h4 className="text-white font-serif text-xl mb-2">Other questions?</h4>
            <a href="mailto:reservations@canlis.com" className="text-canlis-gold hover:text-white transition-colors flex items-center justify-center text-base">
                <Mail size={16} className="mr-2" /> Please email reservations@canlis.com
            </a>
        </div>

      </div>
    </div>
  );
};

export default Reservations;