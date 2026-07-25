import { motion } from 'framer-motion';
import { MapPin, ArrowRight, CheckCircle2, Navigation } from 'lucide-react';
import { popularDestinations, internationalPackages } from '../../data/destinationsData';

const DestinationsSection = () => {
  return (
    <section id="destinations" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-light -skew-x-12 transform origin-top translate-x-20 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">Destinations</span>
          <h2 className="text-4xl md:text-5xl font-black text-dark mb-6 tracking-tight">
            Where Do You <span className="text-primary">Want To Go?</span>
          </h2>
          <p className="text-lg text-gray-600 font-medium">
            Explore popular Indian getaways and international tour packages in one place.
          </p>
        </div>

        {/* Popular Destinations */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h3 className="text-3xl font-bold text-dark mb-2">Popular Destinations</h3>
              <p className="text-gray-600">From the misty mountains of Himachal to the golden deserts of Rajasthan.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDestinations.map((dest, idx) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 overflow-hidden group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                  <img src={dest.image} alt={dest.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-dark flex items-center gap-1">
                      <span>{dest.icon}</span> {dest.title}
                    </span>
                  </div>
                  {dest.badge && (
                    <div className="absolute top-4 right-4 z-20">
                      <span className="bg-primary text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
                        {dest.badge}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{dest.tag}</div>
                  <h4 className="text-xl font-bold text-dark mb-3">{dest.title}</h4>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">{dest.desc}</p>
                  
                  <a href={`#destinations-${dest.id}`} className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors group/link">
                    Plan this trip
                    <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* International Packages */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h3 className="text-3xl font-bold text-dark mb-2">International Tour Packages</h3>
              <p className="text-gray-600">Real destination photos, handpicked itineraries, and easy quote requests.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internationalPackages.map((pkg, idx) => (
              <motion.div 
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden flex flex-col group hover:shadow-[0_20px_50px_rgba(0,56,168,0.1)] transition-all duration-300"
              >
                <div className="h-56 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-sm font-bold rounded-full text-dark flex items-center gap-1">
                      <span>{pkg.flag}</span> {pkg.title}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                    <div>
                      <div className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">{pkg.tag}</div>
                      <h4 className="text-2xl font-bold text-white">{pkg.title}</h4>
                    </div>
                    <div className="bg-primary/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-bold">
                      {pkg.duration}
                    </div>
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                    <div>
                      <span className="text-xs text-gray-500 uppercase font-semibold">Starting From</span>
                      <div className="text-2xl font-black text-primary">{pkg.price}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-start gap-2 mb-3">
                      <Navigation size={18} className="text-primary shrink-0 mt-0.5" />
                      <p className="text-sm font-medium text-dark leading-snug">{pkg.itinerary}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6 space-y-2 flex-grow">
                    {pkg.inclusions.map((inclusion, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                        <span>{inclusion}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 mt-auto">
                    <a href={`#pkg-${pkg.id}`} className="flex-1 py-3 px-4 border border-primary text-primary hover:bg-primary/5 text-center font-bold rounded-xl transition-colors text-sm">
                      View highlights
                    </a>
                    <a href="tel:+917880042400" className="flex-1 py-3 px-4 bg-primary hover:bg-primary-dark text-white text-center font-bold rounded-xl transition-colors shadow-md shadow-primary/20 text-sm">
                      Get Quote
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-light px-6 py-4 rounded-2xl border border-gray-200">
            <MapPin className="text-primary" size={24} />
            <span className="text-dark font-medium text-lg">Don't see your destination? <a href="#contact" className="text-primary font-bold hover:underline">Ask us, we go everywhere!</a></span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DestinationsSection;
