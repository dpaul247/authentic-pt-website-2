
import { Shield, CreditCard, FileText, DollarSign } from 'lucide-react';

const InsuranceSection = () => {
  const insuranceOptions = [
    {
      icon: Shield,
      title: "Most Major Insurance Plans",
      description: "We work with most major insurance plans (out of network) to make quality care accessible"
    },
    {
      icon: CreditCard,
      title: "Auto & Personal Injury Insurance",
      description: "Comprehensive coverage for accident-related injuries and rehabilitation"
    },
    {
      icon: FileText,
      title: "New York Workers' Compensation",
      description: "Specialized support for workplace injury claims and recovery"
    },
    {
      icon: DollarSign,
      title: "Out-of-Pocket Payment Options",
      description: "Flexible payment options available for those without insurance coverage"
    }
  ];

  return (
    <section className="py-20 bg-brand-teal-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal-800 mb-6">
              Insurance & Payment Options
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We work with your insurance to make quality care accessible and affordable
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {insuranceOptions.map((option, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-brand-teal-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <option.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-brand-teal-800 mb-4">{option.title}</h3>
                <p className="text-gray-600 leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <p className="text-lg text-gray-600 italic">
              We'll help you understand your coverage and payment options during scheduling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceSection;
