
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-white'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/52a1100c-ea9f-4774-bcaf-c006f30341cf.png" 
              alt="Authentic Physical Therapy Logo" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-brand-teal-800">AUTHENTIC</h1>
              <p className="text-sm text-brand-teal-600 -mt-1">PHYSICAL THERAPY</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-brand-teal-600 font-medium transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-brand-teal-600 font-medium transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-brand-teal-600 font-medium transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-brand-teal-600 font-medium transition-colors">
              Contact
            </button>
            <a href="tel:(201)256-3623" className="flex items-center space-x-2 bg-brand-teal-600 text-white px-4 py-2 rounded-lg hover:bg-brand-teal-700 transition-colors">
              <Phone className="h-4 w-4" />
              <span>(201) 256-3623</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-brand-teal-600"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-left text-gray-700 hover:text-brand-teal-600 font-medium">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-brand-teal-600 font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-brand-teal-600 font-medium">
                Services
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-brand-teal-600 font-medium">
                Contact
              </button>
              <a href="tel:(201)256-3623" className="flex items-center space-x-2 bg-brand-teal-600 text-white px-4 py-2 rounded-lg hover:bg-brand-teal-700 transition-colors w-fit">
                <Phone className="h-4 w-4" />
                <span>(201) 256-3623</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
