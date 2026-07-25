import { motion } from 'framer-motion';
import { fleetOptions, businessInfo } from '../../data/businessData';
import { Users, Briefcase, Snowflake, Phone, MessageCircle } from 'lucide-react';

const FleetSlider = () => {
  const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent("Hi KrideOne, I want to book a cab.")}`;

  return (
    <section id="fleet" className="py-24 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Premium Mobility</span>
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-6">Our Fleet & Cabs</h2>
            <p className="text-gray-600 text-lg">Choose from our wide range of well-maintained vehicles for outstation trips, airport transfers, and local sightseeing.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetOptions.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl hover:border-accent/30 transition-all duration-300 flex flex-col group"
            >
              {/* Image container */}
              <div className="h-56 overflow-hidden relative bg-gray-100">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-dark text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {vehicle.type}
                </div>
              </div>
              
              {/* Details */}
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-dark mb-4">{vehicle.name}</h3>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users size={16} className="text-primary" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Briefcase size={16} className="text-accent" />
                    <span>{vehicle.luggage}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Snowflake size={16} className="text-blue-400" />
                    <span>{vehicle.ac ? 'AC Available' : 'Non-AC'}</span>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                  <a 
                    href="tel:+919999999999"
                    className="flex-1 bg-white border border-gray-200 text-dark hover:bg-gray-50 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1 text-sm transition-colors"
                  >
                    <Phone size={15} /> Get Quote
                  </a>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1 text-sm transition-colors shadow-sm shadow-[#25D366]/30"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleetSlider;
