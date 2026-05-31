import React from 'react';
import { Card } from '@/components/ui/Card';
import { Testimonial } from '@/types';

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Home Seller',
      content: 'HomeMine helped me sell my home fast and at a great price. Their team was professional, knowledgeable, and always available to answer our questions.',
      rating: 5,
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Property Investor',
      content: 'I\'ve worked with many real estate agencies, but HomeMine stands out. Their market insights helped me make profitable investment decisions.',
      rating: 5,
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      role: 'Home Seller',
      content: 'Sold my property in just 3 weeks! The marketing strategy was excellent and the entire process was smooth and stress-free.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6">
              <div className="flex mb-4">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <span key={i} className="text-accent-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-neutral-700 mb-4 italic">"{testimonial.content}"</p>
              <div>
                <div className="font-bold text-neutral-900">{testimonial.name}</div>
                <div className="text-sm text-neutral-500">{testimonial.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
