import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { businessInfo } from '../../data/businessData';

const FloatingActions = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(businessInfo.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50 items-end">
      {/* WhatsApp Button */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform hover:shadow-xl relative group"
        aria-label="WhatsApp Us"
      >
        <span className="absolute right-16 bg-white text-gray-800 text-sm font-semibold px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          WhatsApp Us
        </span>
        <MessageCircle size={28} />
      </a>

      {/* Call Button (Mobile Only) */}
      <a 
        href="tel:+919999999999" 
        className="md:hidden w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
        aria-label="Call Us"
      >
        <Phone size={26} />
      </a>

      {/* Back to Top */}
      <button 
        onClick={scrollToTop}
        className={`w-12 h-12 bg-primary/90 backdrop-blur-sm text-white rounded-full flex items-center justify-center shadow-md hover:bg-primary transition-all duration-300 ${showTopBtn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default FloatingActions;
