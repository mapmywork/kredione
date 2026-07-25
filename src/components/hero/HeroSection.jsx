import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import MultiSearchWidget from './MultiSearchWidget';

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-black">
      {/* New 4K Ujjain Night Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{ 
          backgroundImage: 'url("/images/hero/ujjain_hero_v2.png")',
        }}
      ></div>
      
      {/* Pure Black Tint & Gradient Overlays for Maximum Contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/90 via-black/45 to-black/20"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -60, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-white pt-10 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 mb-6 shadow-2xl">
              <ShieldCheck className="text-primary" size={18} />
              <span className="text-sm font-bold tracking-wide text-white drop-shadow">K1 Trusted Travel Brand</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
              Your <span className="text-white">All-In-One</span> <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary-dark relative">
                Travel Partner.
                {/* Underline decorative swoosh */}
                <svg className="absolute w-full h-4 -bottom-2 left-0 text-primary opacity-80" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00035 7.15392C54.4048 2.01633 125.109 -2.01018 198.001 7.15392" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Instant Flights, Premium Taxi Cabs, Hotel Stays & Spiritual Yatras across India.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-extrabold text-lg transition-all shadow-[0_10px_25px_rgba(0,56,168,0.5)] hover:shadow-[0_15px_35px_rgba(0,56,168,0.7)] flex items-center justify-center gap-2 group active:scale-95 hover:-translate-y-0.5">
                Explore Services
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="tel:+917880042400" className="px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/40 text-white rounded-full font-extrabold text-lg transition-all flex items-center justify-center shadow-lg active:scale-95 hover:-translate-y-0.5">
                Call Now
              </a>
            </div>
            
            {/* Trust indicators below buttons */}
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} className="w-11 h-11 rounded-full border-2 border-primary shadow-md object-cover" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-primary mb-1 drop-shadow">
                  {[1, 2, 3, 4, 5].map(i => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-white/90 text-sm font-bold drop-shadow">10,000+ Happy Travelers</p>
              </div>
            </div>
          </motion.div>
          
          {/* Right Content / Widget with Pop Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <MultiSearchWidget />
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
