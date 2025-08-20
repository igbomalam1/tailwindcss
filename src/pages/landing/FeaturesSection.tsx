import React from 'react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: "🎨",
      title: "Beautiful Design",
      description: "Create stunning interfaces with utility-first CSS framework"
    },
    {
      icon: "📱",
      title: "Responsive",
      description: "Built-in responsive design utilities for all screen sizes"
    },
    {
      icon: "⚡",
      title: "Fast Development",
      description: "Rapidly build custom designs without leaving your HTML"
    },
    {
      icon: "🔧",
      title: "Highly Customizable",
      description: "Extend and customize to match your brand perfectly"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Tailwind CSS?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the power of utility-first CSS framework that makes styling 
            your applications faster and more efficient than ever before.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
