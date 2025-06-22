
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import CareApproachSection from '@/components/CareApproachSection';
import InsuranceSection from '@/components/InsuranceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CareApproachSection />
      <InsuranceSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
