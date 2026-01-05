import React from 'react';

export const WhyUs: React.FC = () => {
  const reasons = [
    {
      title: 'Expert Knowledge',
      description: 'Our team has deep knowledge of the local market and industry trends.',
    },
    {
      title: 'Personalized Service',
      description: 'We tailor our approach to meet your unique needs and preferences.',
    },
    {
      title: 'Proven Track Record',
      description: 'Thousands of successful transactions and satisfied clients.',
    },
    {
      title: 'Full Support',
      description: 'We guide you through every step of the process from start to finish.',
    },
  ];

  return (
    <section id="why-us" className="pt-24 pb-20 bg-primary-50 scroll-mt-[140px]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            Why Choose <span className="font-inter font-bold text-4xl">HomeMine</span>?
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            We're committed to providing exceptional service and results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                {index + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{reason.title}</h3>
                <p className="text-neutral-600">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
