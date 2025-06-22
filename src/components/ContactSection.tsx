
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal-800 mb-6">
              Ready to Get Back to Your Active Life?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-8">
              Don't let pain or injury keep you on the sidelines. At Authentic Physical Therapy, 
              we're committed to listening to your concerns, understanding your goals, and creating 
              a personalized treatment plan that gets you back to doing what you love.
            </p>
            <p className="text-2xl font-bold text-brand-teal-600">
              Take the first step toward your recovery today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-brand-teal-800 mb-8">Contact Information</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-teal-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-teal-800 mb-2">Address</h4>
                    <p className="text-gray-600">
                      265 W Grand St<br/>
                      Elizabeth, NJ 07202
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Serving Elizabeth, NJ and surrounding communities
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-brand-teal-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-teal-800 mb-2">Phone</h4>
                    <a 
                      href="tel:(201)256-3623" 
                      className="text-2xl font-bold text-brand-teal-600 hover:text-brand-teal-700 transition-colors"
                    >
                      (201) 256-3623
                    </a>
                    <p className="text-gray-600 mt-1">
                      Call to Schedule Your Appointment
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-brand-teal-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-teal-800 mb-2">Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 5:00 PM
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Evening and weekend appointments available by request
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-brand-teal-50 p-8 rounded-2xl">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-brand-teal-800 mb-6">
                  Schedule Your Appointment Today
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Ready to start your journey back to an active, pain-free life? 
                  Our experienced team is here to help you every step of the way.
                </p>
                
                <div className="space-y-4">
                  <a 
                    href="tel:(201)256-3623" 
                    className="flex items-center justify-center space-x-3 bg-brand-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-brand-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg w-full"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Call (201) 256-3623</span>
                  </a>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-500">
                      No referral required • Most insurance accepted
                    </p>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-white rounded-xl">
                  <h4 className="text-lg font-bold text-brand-teal-800 mb-3">
                    What to Expect
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-2 text-left">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Thorough initial assessment</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Personalized treatment plan</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>45-60 minute treatment sessions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>One-on-one attention</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
