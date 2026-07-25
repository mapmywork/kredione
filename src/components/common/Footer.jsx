import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { businessInfo, servicesList } from '../../data/businessData';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t-[6px] border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center relative overflow-hidden">
                <span className="text-primary-dark font-bold text-xl tracking-tighter relative z-10 flex">
                  K<span className="text-accent">1</span>
                </span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Kride<span className="text-accent">One</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted all-in-one travel partner based in Ujjain, MP. We offer premium flights, cabs, stays, and sacred yatras with absolute transparency and 24/7 support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full inline-block"></span>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Fleet', 'Yatras', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-accent transition-colors flex items-center gap-1 text-sm group">
                    <ChevronRight size={14} className="text-accent opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full inline-block"></span>
              Our Services
            </h3>
            <ul className="space-y-2">
              {servicesList.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-white rounded-full inline-block"></span>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={18} />
                <a href="tel:+919999999999" className="text-gray-400 hover:text-white transition-colors text-sm">
                  {businessInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gray-400 shrink-0" size={18} />
                <a href={`mailto:${businessInfo.email}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {businessInfo.email}
                </a>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} KrideOne Travel Services. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
