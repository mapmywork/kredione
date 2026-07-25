import { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { businessInfo } from '../../data/businessData';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Yatras', href: '#yatras' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-primary-dark flex items-center justify-center relative overflow-hidden shadow-lg border-2 border-white/20">
              <span className="text-white font-bold text-xl tracking-tighter relative z-10 flex">
                K<span className="text-accent">1</span>
              </span>
              {/* Swoosh effect */}
              <div className="absolute -bottom-2 -left-2 w-full h-full border-t-2 border-r-2 border-accent rounded-full opacity-60 rotate-45 transform scale-150"></div>
            </div>
            <span className={`text-2xl font-black tracking-tight ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
              Kride<span className="text-accent">One</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`font-medium transition-colors hover:text-accent ${isScrolled ? 'text-slate' : 'text-white/90 drop-shadow-sm'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="tel:+919999999999" className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 ${isScrolled ? 'bg-accent text-white shadow-md' : 'bg-white/20 text-white backdrop-blur-sm border border-white/30 hover:bg-white hover:text-primary'}`}>
              <PhoneCall size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-primary' : 'text-white'}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 origin-top overflow-hidden ${isMobileMenuOpen ? 'max-h-96 border-t' : 'max-h-0'}`}>
        <div className="px-4 py-4 space-y-4 flex flex-col">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-slate font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:+919999999999" className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent text-white font-bold mt-4 shadow-sm">
            <PhoneCall size={18} />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
