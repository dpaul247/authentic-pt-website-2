
import { Bone, Shield2, Stethoscope, Car, Briefcase, Users } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Bone,
      title: "Orthopedic Conditions",
      description: "From joint pain to mobility issues - comprehensive care for bone and muscle conditions"
    },
    {
      icon: Shield2,
      title: "Chronic Pain Management",
      description: "Long-term solutions for lasting relief from persistent pain conditions"
    },
    {
      icon: Stethoscope,
      title: "Post-Surgical Rehabilitation",
      description: "Expert recovery support after surgery to get you back to full function"
    },
    {
      icon: Car,
      title: "Auto-Accident Injuries",
      description: "Comprehensive care for collision-related injuries and recovery"
    },
    {
      icon: Briefcase,
      title: "Workplace Injuries",
      description: "Getting you back to work safely and confidently after job-related injuries"
    },
    {
      icon: Users,
      title: "Geriatric Care",
      description: "Specialized treatment designed for our senior community's unique needs"
    }
  ];

  const conditions = [
    "Back Pain", "Knee Injuries", "Shoulder Problems", "Neck Pain", 
    "Hand Conditions", "Ankle Conditions", "Joint Mobility", "Muscle Strains"
  ];

  return (
    <section id="services" className="py-20 bg-brand-teal-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal-800 mb-6">
              Comprehensive Care for Your Active Life
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We specialize in treating the conditions that matter most to working adults and active individuals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-brand-teal-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-brand-teal-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-brand-teal-800 mb-6 text-center">
              Conditions We Treat
            </h3>
            <p className="text-lg text-gray-600 text-center mb-8">
              Whether you're dealing with any of these conditions, we have the experience to help you heal:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {conditions.map((condition, index) => (
                <div key={index} className="bg-brand-teal-50 p-4 rounded-lg text-center">
                  <span className="text-brand-teal-700 font-semibold">{condition}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
