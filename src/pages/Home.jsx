import HeroSection from '../components/hero/HeroSection';
import ServiceGrid from '../components/services/ServiceGrid';
import DestinationsSection from '../components/destinations/DestinationsSection';
import YatraShowcase from '../components/yatras/YatraShowcase';
import FleetSlider from '../components/fleet/FleetSlider';
import WhyChooseUs from '../components/trust/WhyChooseUs';
import ReviewsSection from '../components/trust/ReviewsSection';
import ContactSection from '../components/contact/ContactSection';

const Home = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <ServiceGrid />
      <DestinationsSection />
      <YatraShowcase />
      <FleetSlider />
      <WhyChooseUs />
      <ReviewsSection />
      <ContactSection />
    </div>
  );
};

export default Home;
