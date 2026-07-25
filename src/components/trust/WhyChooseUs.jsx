import { motion } from 'framer-motion';
import { Layers, Map, CheckCircle2, Clock } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Multi-Service Hub",
      description: "Book flights, cabs, hotels, and holiday packages all under one seamless umbrella.",
      icon: Layers,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "Spiritual Tour Expertise",
      description: "Direct local support and deep expertise in Ujjain and Central India pilgrimages.",
      icon: Map,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      id: 3,
      title: "Transparent Pricing",
      description: "Clear, upfront fares with zero hidden surge costs or unexpected last-minute fees.",
      icon: CheckCircle2,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      id: 4,
      title: "24/7 Dedicated Support",
      description: "Instant chat and call assistance available whenever and wherever you travel.",
      icon: Clock,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text & Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Why Choose KrideOne</span>
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-6 leading-tight">We Make Your Travel <br/> <span className="text-primary">Effortless.</span></h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-lg">
              With years of local expertise and a commitment to premium service, we ensure every journey you take is safe, comfortable, and memorable.
            </p>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 w-full max-w-lg">
              <img 
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop" 
                alt="Happy Travelers" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-lg">K1</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Trusted by Thousands</h4>
                    <p className="text-white/80 text-sm">Rated 4.9/5 by our customers</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-light rounded-2xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.bgColor} ${feature.color} group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
