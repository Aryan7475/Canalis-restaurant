import React, { useEffect } from 'react';
import { OPEN_POSITIONS } from '../constants';
import { ArrowRight, Mail } from 'lucide-react';

const Careers: React.FC = () => {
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
      <div className="max-w-[95%] 2xl:max-w-[1920px] mx-auto px-6 md:px-12">
        
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-20 fade-in-section">
            <div className="flex flex-col justify-center">
                <h1 className="text-5xl md:text-6xl font-serif text-white mb-8">Working at Canlis</h1>
                <div className="font-light text-lg leading-relaxed space-y-6 max-w-xl">
                    <p>
                        We’re honored you are interested in joining our team. To help that process, we recommend you read most of this entire website to figure out what makes us tick. 
                    </p>
                    <p>
                        We recommend thinking about how working here will help you become more of who you want to become, not what you want to become. We recommend taking the advice of your mother — whatever it was she said, try to remember — it’s going to help you get a job here.
                    </p>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/10 max-w-lg">
                    <h3 className="text-white font-serif text-xl mb-4">How to Apply</h3>
                    <p className="mb-5 text-sm">Please send a resume and cover letter to Andy Pelander at work@canlis.com. Applications are reviewed on Wednesdays and Fridays.</p>
                    <a href="mailto:work@canlis.com" className="inline-flex items-center text-canlis-gold uppercase tracking-widest text-xs font-bold hover:text-white transition-colors">
                        <Mail size={14} className="mr-3" /> Email Application
                    </a>
                </div>
            </div>
            <div className="relative h-[600px] w-full overflow-hidden">
                 <img 
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2577&auto=format&fit=crop" 
                    alt="Kitchen Team" 
                    className="w-full h-full object-cover grayscale opacity-80 hover:scale-105 transition-transform duration-700"
                />
            </div>
        </div>

        {/* You Matter */}
        <div className="bg-white/5 p-8 md:p-16 mb-20 fade-in-section border border-white/5">
            <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">Our Philosophy</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-8">You Matter</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-gray-400 font-light leading-relaxed text-lg">
                <p>
                    It might be different here from the last place you worked. Canlis is a place where employees are nurtured and grown. The standards here aren’t any lower and the job is not any easier. We just don’t compromise one another for the sake of getting our work done. It’s not cool, and it turns out to be super counterproductive.
                </p>
                <p>
                    We hire learners and we are learners ourselves. There is a humility inherent to this approach and we want you to have this…or at least to desperately want to have this. It is a requirement for employment.
                </p>
            </div>
        </div>

        {/* Benefits Grid */}
        <div className="mb-20 fade-in-section">
            <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-8">Benefits & Perks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Insurance */}
                <div className="border border-white/10 p-8 hover:border-canlis-gold/30 transition-colors">
                    <h4 className="text-white font-serif text-xl mb-3">Insurance</h4>
                    <p className="text-sm leading-6 mb-4">
                        Employees have the option of enrolling after working for 60 days (30+ hours/week). Canlis offers medical, vision, dental, and life insurance.
                    </p>
                    <ul className="text-xs text-gray-500 space-y-2 list-disc list-inside">
                        <li>75% covered for Employee</li>
                        <li>75% covered for Dependents</li>
                    </ul>
                </div>

                {/* 401k */}
                <div className="border border-white/10 p-8 hover:border-canlis-gold/30 transition-colors">
                    <h4 className="text-white font-serif text-xl mb-3">401k Match</h4>
                    <p className="text-sm leading-6">
                        Canlis offers all staff members a 401k program that matches 75% up to 8% of your pay. This is awesome. Ask around.
                    </p>
                </div>

                {/* Schedule */}
                <div className="border border-white/10 p-8 hover:border-canlis-gold/30 transition-colors">
                    <h4 className="text-white font-serif text-xl mb-3">Schedule</h4>
                    <p className="text-sm leading-6">
                        We value rest. Canlis is closed Sundays, Mondays, and most holidays. And we’ll never serve brunch.
                    </p>
                </div>

                 {/* Dining */}
                 <div className="border border-white/10 p-8 hover:border-canlis-gold/30 transition-colors md:col-span-2 lg:col-span-3">
                    <h4 className="text-white font-serif text-xl mb-3">Dining Privileges</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <p className="text-sm leading-6">
                            <strong className="text-white">Immediate:</strong> Hourly employees receive 50% off all food and non-alcoholic beverages starting as soon as they are hired.
                        </p>
                        <p className="text-sm leading-6">
                            <strong className="text-white">After 6 Months:</strong> All employees receive a "dinner for two" continuing education credit each calendar year (excluding alcohol).
                        </p>
                    </div>
                    <p className="text-xs text-gray-500 mt-4 italic">*Restrictions apply (Friday/Saturday/December).</p>
                </div>
            </div>
        </div>

        {/* PTO Table */}
        <div className="mb-20 fade-in-section">
            <h3 className="text-2xl font-serif text-white mb-6">Paid Time Off (PTO)</h3>
            <p className="text-gray-400 font-light mb-6 text-base">We eat like royalty and celebrate taking time off. Canlis provides universal PTO for vacation, sick, or safe leave.</p>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                        <tr className="border-b border-white/20">
                            <th className="py-4 text-xs tracking-widest uppercase text-canlis-gold font-sans">Years Worked</th>
                            <th className="py-4 text-xs tracking-widest uppercase text-canlis-gold font-sans">Accrual Rate*</th>
                            <th className="py-4 text-xs tracking-widest uppercase text-canlis-gold font-sans">PTO Days (Approx)</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-300">
                        <tr className="border-b border-white/5">
                            <td className="py-4">0 - 3 Years</td>
                            <td className="py-4">1.08</td>
                            <td className="py-4">7 Days</td>
                        </tr>
                        <tr className="border-b border-white/5">
                            <td className="py-4">4 - 5 Years</td>
                            <td className="py-4">1.54</td>
                            <td className="py-4">10 Days</td>
                        </tr>
                        <tr className="border-b border-white/5">
                            <td className="py-4">6 - 10 Years</td>
                            <td className="py-4">1.85</td>
                            <td className="py-4">12 Days</td>
                        </tr>
                        <tr className="border-b border-white/5">
                            <td className="py-4">11+ Years</td>
                            <td className="py-4">2.31</td>
                            <td className="py-4">15 Days</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">*Accrual is PTO hours per 40 hours worked.</p>
        </div>

        {/* Mission / Vision / Values */}
        <div className="bg-canlis-charcoal p-10 lg:p-20 text-center space-y-16 fade-in-section">
            <div>
                <h4 className="text-canlis-gold text-xs tracking-[0.2em] uppercase mb-4">Our Mission</h4>
                <p className="text-2xl md:text-4xl font-serif text-white italic">"To inspire all people to turn toward one another."</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left max-w-5xl mx-auto">
                <div>
                    <h4 className="text-canlis-gold text-xs tracking-[0.2em] uppercase mb-4">Our Vision</h4>
                    <p className="text-base text-gray-400 leading-7">
                        The Vision is our strategy to successfully accomplish the mission: We are striving to be the world’s most respected restaurant. Our people are flourishing, growing personally, emotionally, relationally, and professionally. We serve one another and our guests in a way that makes people feel valued and restored.
                    </p>
                </div>
                <div>
                    <h4 className="text-canlis-gold text-xs tracking-[0.2em] uppercase mb-4">Our Values</h4>
                    <p className="text-base text-gray-400 leading-7">
                        We value trustworthiness, generosity, and other centeredness.
                    </p>
                </div>
            </div>
        </div>

        {/* Current Roles */}
        <div className="mt-20 fade-in-section">
             <h2 className="text-canlis-gold font-sans text-xs tracking-[0.2em] uppercase mb-8">Current Opportunities</h2>
             <div className="grid grid-cols-1 gap-4">
                {OPEN_POSITIONS.map((job) => (
                    <div key={job.id} className="group flex flex-col md:flex-row md:items-center justify-between bg-white/5 p-8 border border-white/5 hover:border-canlis-gold/50 transition-colors">
                        <div className="mb-4 md:mb-0">
                            <h3 className="text-xl font-serif text-white group-hover:text-canlis-gold transition-colors">{job.title}</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{job.department} &bull; {job.type}</p>
                            <p className="text-xs text-gray-500 mt-2 italic">Includes medical, dental, 401k, vacation, and dining benefits.</p>
                        </div>
                        <a href="mailto:work@canlis.com" className="text-sm font-sans text-white border-b border-white/20 pb-1 inline-flex items-center w-max group-hover:border-canlis-gold transition-colors">
                            Apply via Email <ArrowRight size={16} className="ml-2" />
                        </a>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Careers;