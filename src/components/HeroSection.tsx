
import { ArrowRight, Phone } from 'lucide-react';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-brand-teal-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <img 
              src="/lovable-uploads/52a1100c-ea9f-4774-bcaf-c006f30341cf.png" 
              alt="Authentic Physical Therapy Logo" 
              className="h-24 w-auto mx-auto mb-6"
            />
            <h1 className="text-5xl md:text-6xl font-bold text-brand-teal-800 mb-4">
              AUTHENTIC PHYSICAL THERAPY
            </h1>
            <p className="text-2xl md:text-3xl text-brand-teal-600 font-light italic mb-8">
              Getting You Back to Your Active Life
            </p>
          </div>

          <div className="mb-12 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h2 className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
              Welcome to Authentic Physical Therapy in Elizabeth, New Jersey
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              At Authentic Physical Therapy, we believe your active lifestyle shouldn't be put on hold. 
              Whether you're dealing with chronic pain, recovering from surgery, or getting back on your feet after an injury, 
              our mission is simple: to get you back to your active lifestyle as quickly and safely as possible.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{animationDelay: '0.4s'}}>
            <button 
              onClick={scrollToContact}
              className="flex items-center space-x-2 bg-brand-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-brand-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <span>Schedule Your Appointment</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <a 
              href="tel:(201)256-3623" 
              className="flex items-center space-x-2 border-2 border-brand-teal-600 text-brand-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-brand-teal-600 hover:text-white transition-all duration-300"
            >
              <Phone className="h-5 w-5" />
              <span>(201) 256-3623</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
