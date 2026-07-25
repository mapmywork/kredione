import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, CarTaxiFront, Hotel, Bus, Palmtree, Landmark, Globe, ShieldCheck, Search, Calendar, MapPin, Users } from 'lucide-react';

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'taxis', label: 'Taxis', icon: CarTaxiFront },
  { id: 'hotels', label: 'Hotels', icon: Hotel },
  { id: 'buses', label: 'Buses', icon: Bus },
  { id: 'yatras', label: 'Yatras', icon: Landmark }
];

const MultiSearchWidget = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className="bg-black/80 backdrop-blur-2xl border-2 border-white/25 rounded-3xl p-5 md:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] w-full max-w-2xl mx-auto relative overflow-hidden">
      {/* Dynamic Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-36 bg-primary/25 blur-3xl -z-10"></div>
      
      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6 pb-2 border-b border-white/10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 whitespace-nowrap shrink-0 ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Forms Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'flights' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">From</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <Plane className="text-white/50 mr-3 shrink-0 transform -rotate-45" size={20} />
                  <input type="text" placeholder="Origin City" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">To</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <MapPin className="text-white/50 mr-3 shrink-0" size={20} />
                  <input type="text" placeholder="Destination City" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">Departure Date</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <Calendar className="text-white/50 mr-3 shrink-0" size={20} />
                  <input type="date" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">Travellers & Class</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors cursor-pointer">
                  <Users className="text-white/50 mr-3 shrink-0" size={20} />
                  <div className="text-white font-medium">1 Adult, Economy</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'taxis' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative md:col-span-2">
                <div className="flex gap-4 mb-3">
                  <label className="flex items-center gap-2 text-white cursor-pointer group">
                    <input type="radio" name="tripType" className="accent-primary" defaultChecked />
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">Outstation</span>
                  </label>
                  <label className="flex items-center gap-2 text-white/70 cursor-pointer group">
                    <input type="radio" name="tripType" className="accent-primary" />
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">Airport Transfer</span>
                  </label>
                  <label className="flex items-center gap-2 text-white/70 cursor-pointer group">
                    <input type="radio" name="tripType" className="accent-primary" />
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">Local Hourly</span>
                  </label>
                </div>
              </div>
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">Pickup City</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <MapPin className="text-white/50 mr-3 shrink-0" size={20} />
                  <input type="text" placeholder="E.g. Ujjain" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-white/70 text-xs uppercase tracking-wider font-semibold mb-1 ml-1">Drop City</label>
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <MapPin className="text-white/50 mr-3 shrink-0" size={20} />
                  <input type="text" placeholder="E.g. Indore" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium" />
                </div>
              </div>
            </div>
          )}

          {/* Placeholders for other tabs */}
          {['hotels', 'buses', 'yatras'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                {activeTab === 'hotels' && <Hotel size={32} className="text-primary" />}
                {activeTab === 'buses' && <Bus size={32} className="text-primary" />}
                {activeTab === 'yatras' && <Landmark size={32} className="text-primary" />}
              </div>
              <h3 className="text-white font-bold text-lg mb-2 capitalize">Search {activeTab}</h3>
              <p className="text-white/60 text-sm max-w-xs mx-auto">
                Enter your details to find the best deals and packages for your journey.
              </p>
              <div className="mt-6 w-full relative">
                <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4 py-3 focus-within:border-primary focus-within:bg-white/20 transition-colors">
                  <MapPin className="text-white/50 mr-3 shrink-0" size={20} />
                  <input type="text" placeholder="Where do you want to go?" className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 font-medium" />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Action Button */}
      <div className="mt-6">
        <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/40 active:scale-[0.98]">
          <Search size={20} />
          <span>Search Options</span>
        </button>
      </div>

    </div>
  );
};

export default MultiSearchWidget;
