import React from 'react';
import { Card } from '@/components/ui/Card';

export const Services: React.FC = () => {
  const services = [
    {
      title: 'Buy Property',
      description: 'Find your perfect home with our extensive listings and expert guidance.',
      icon: '🏠',
    },
    {
      title: 'Sell Property',
      description: 'Get the best value for your property with our proven marketing strategies.',
      icon: '💰',
    },
    {
      title: 'Rent Property',
      description: 'Discover rental properties that fit your lifestyle and budget.',
      icon: '🔑',
    },
    {
      title: 'Investment Consulting',
      description: 'Make smart real estate investments with our professional advice.',
      icon: '📈',
    },
  ];

  return (
    <section id="services" className="pt-24 pb-20 bg-neutral-50 scroll-mt-[140px]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            We offer comprehensive real estate services to meet all your property needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">{service.title}</h3>
              <p className="text-neutral-600">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
