
const Footer = () => {
  return (
    <footer className="bg-brand-teal-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img 
                src="/lovable-uploads/52a1100c-ea9f-4774-bcaf-c006f30341cf.png" 
                alt="Authentic Physical Therapy Logo" 
                className="h-12 w-auto filter brightness-0 invert"
              />
              <div>
                <h3 className="text-2xl font-bold">AUTHENTIC PHYSICAL THERAPY</h3>
              </div>
            </div>
            <p className="text-brand-teal-100 text-lg">
              Getting You Back to Your Active Life
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <p className="text-brand-teal-100 mb-2">265 W Grand St</p>
              <p className="text-brand-teal-100 mb-4">Elizabeth, NJ 07202</p>
              <a 
                href="tel:(201)256-3623" 
                className="text-xl font-bold text-white hover:text-brand-teal-100 transition-colors"
              >
                (201) 256-3623
              </a>
            </div>

            <div className="text-center">
              <h4 className="text-lg font-bold mb-4">Hours</h4>
              <p className="text-brand-teal-100 mb-2">Monday - Friday</p>
              <p className="text-brand-teal-100 mb-4">9:00 AM - 5:00 PM</p>
              <p className="text-sm text-brand-teal-100">
                Evening & weekend appointments<br/>available by request
              </p>
            </div>

            <div className="text-center md:text-right">
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <p className="text-brand-teal-100 mb-2">Orthopedic Conditions</p>
              <p className="text-brand-teal-100 mb-2">Chronic Pain Management</p>
              <p className="text-brand-teal-100 mb-2">Post-Surgical Rehabilitation</p>
              <p className="text-brand-teal-100">Auto-Accident Injuries</p>
            </div>
          </div>

          <div className="border-t border-brand-teal-700 pt-8 text-center">
            <p className="text-brand-teal-100">
              © 2024 Authentic Physical Therapy. All rights reserved. | 
              Serving Elizabeth, NJ and surrounding communities
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
