import { motion } from 'framer-motion';
import { yatraPackages } from '../../data/businessData';
import { MapPin, Clock, CalendarDays, ArrowRight } from 'lucide-react';

const YatraShowcase = () => {
  return (
    <section id="yatras" className="py-24 bg-dark relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1596799042595-88849b251a37?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/95 to-dark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-1 bg-accent rounded-full"></span>
              <span className="text-accent font-bold tracking-wider uppercase text-sm">Spiritual Journeys</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Sacred Yatras & Tours</h2>
            <p className="text-gray-400 text-lg">Experience divine destinations with our curated spiritual packages. Based in Ujjain, we specialize in Mahakal and Central India tours.</p>
          </motion.div>
          
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact"
            className="shrink-0 flex items-center gap-2 text-white bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full backdrop-blur-md transition-colors border border-white/10"
          >
            View All Packages <ArrowRight size={18} />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {yatraPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate rounded-2xl overflow-hidden border border-gray-800 hover:border-accent/50 transition-all duration-300 group"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate via-slate/20 to-transparent"></div>
                
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-accent text-white font-bold px-4 py-1.5 rounded-full shadow-lg">
                  {pkg.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4 -mt-10 relative z-10">
                  {pkg.badges.map((badge, idx) => (
                    <span key={idx} className="bg-primary/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20 shadow-sm">
                      {badge}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{pkg.title}</h3>
                
                <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-primary" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CalendarDays size={16} className="text-primary" />
                    <span>Daily Departures</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-800 pt-5">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin size={16} className="text-accent" />
                    <span>Starts from Ujjain</span>
                  </div>
                  <button className="text-accent hover:text-white font-semibold transition-colors flex items-center gap-1">
                    Book Now <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YatraShowcase;
