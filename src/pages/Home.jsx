import HeroSection from '../components/hero/HeroSection';
import ServiceGrid from '../components/services/ServiceGrid';
import YatraShowcase from '../components/yatras/YatraShowcase';
import FleetSlider from '../components/fleet/FleetSlider';
import WhyChooseUs from '../components/trust/WhyChooseUs';
import ContactSection from '../components/contact/ContactSection';

const Home = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <ServiceGrid />
      <YatraShowcase />
      <FleetSlider />
      <WhyChooseUs />
      <ContactSection />
    </div>
  );
};

export default Home;
