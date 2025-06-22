
import { Award, Users, Heart, Clock } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Award,
      title: "20+ Years Experience",
      description: "Two decades of proven expertise in physical therapy and patient care"
    },
    {
      icon: Users,
      title: "Personalized Care",
      description: "Every patient receives tailored treatment plans for their unique needs"
    },
    {
      icon: Heart,
      title: "Compassionate Approach",
      description: "We combine fresh energy with time-tested treatment approaches"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Evening and weekend appointments available by request"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal-800 mb-6">
              Experience You Can Trust
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              With over two decades of hands-on experience in physical therapy, our practice brings 
              proven expertise to Elizabeth and the surrounding communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We've helped countless patients overcome their physical challenges and return to 
                the activities they love. As a new practice with seasoned experience, we combine 
                fresh energy with time-tested treatment approaches.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every patient receives personalized care tailored to their unique needs and goals. 
                We believe in taking the time to understand your concerns and work with you to 
                create a treatment plan that gets you back to doing what you love.
              </p>
            </div>
            <div className="bg-brand-teal-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-brand-teal-800 mb-4">Our Commitment</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2"></div>
                  <span>Thorough assessment of your condition and goals</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2"></div>
                  <span>45-60 minute treatment sessions for quality care</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2"></div>
                  <span>One-on-one attention and supervised exercises</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-brand-teal-600 rounded-full mt-2"></div>
                  <span>Treatment plans that fit your lifestyle</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-xl hover:bg-brand-teal-50 transition-colors duration-300"
              >
                <div className="bg-brand-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-brand-teal-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
