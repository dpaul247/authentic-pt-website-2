
import { Calendar, ClipboardList, Clock, Heart } from 'lucide-react';

const CareApproachSection = () => {
  const approaches = [
    {
      icon: Calendar,
      title: "Easy Access, No Hassles",
      description: "Schedule directly with us - no referral required - or we gladly accept physician referrals. We believe in removing barriers to your recovery."
    },
    {
      icon: ClipboardList,
      title: "Personalized Treatment Plans",
      description: "Your first visit begins with a thorough assessment of your condition and goals. We listen to your concerns and work with you to create a treatment plan that fits your life."
    },
    {
      icon: Clock,
      title: "Flexible Scheduling for Busy Lives",
      description: "Regular hours Monday-Friday, 9 AM-5 PM, plus after-hours and weekend appointments available by request. Flexible scheduling means faster recovery."
    },
    {
      icon: Heart,
      title: "Quality Time, Quality Care",
      description: "Each treatment session runs 45-60 minutes, giving us the time needed to provide focused one-on-one attention and supervised therapeutic exercises."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal-800 mb-6">
              Your Care, Your Way
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We understand that every patient is unique, which is why we've designed our approach 
              around your individual needs and busy lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-6 p-8 rounded-2xl hover:bg-brand-teal-50 transition-colors duration-300"
              >
                <div className="bg-brand-teal-600 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                  <approach.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-teal-800 mb-4">{approach.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{approach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareApproachSection;
