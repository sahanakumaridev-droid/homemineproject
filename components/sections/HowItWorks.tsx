'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export const HowItWorks: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const steps = [
    {
      number: 1,
      title: 'Get Started in Minutes',
      description:
        'Tell us a little about your home or what you\'re looking for. Our HomeMine Real Estate Concierge Team will reach out almost immediately to answer your questions, offer guidance, and understand exactly what matters most to you. Prefer to talk now? We\'re ready 7 days a week.',
      image: 'http://cjrealestae.zedev.website/wp-content/uploads/2025/10/zlaow.jpg',
      delay: '0ms',
    },
    {
      number: 2,
      title: 'Get Matched with Top Agents',
      description:
        'We\'ll connect you with experienced local agents from top brokerages who know your market inside and out. Review their profiles, ratings, and past performance to find the perfect match for your needs.',
      image: 'http://cjrealestae.zedev.website/wp-content/uploads/2025/10/zlaow2.jpg',
      delay: '150ms',
    },
    {
      number: 3,
      title: 'Close the Deal with Confidence',
      description:
        'Your professional will guide you through every step of the process, from viewing properties to negotiating the best deal. With expert support and transparent communication, you\'ll close with confidence and peace of mind.',
      image: 'http://cjrealestae.zedev.website/wp-content/uploads/2025/10/zsaq5.jpg',
      delay: '300ms',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-block mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="inline-block px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold">
              Our Process
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            How HomeMine Real Estate Works
          </h2>
          <p
            className={`text-xl text-neutral-600 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            Your journey to finding the perfect home starts here. We make it simple, fast, and stress-free.
          </p>
        </div>

        {/* Steps with Vertical Stepper */}
        <div className="max-w-6xl mx-auto space-y-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: step.delay }}
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center`}>
                {/* Image Side */}
                <div className="w-full md:w-1/2">
                  <div className="relative group">
                    {/* Decorative background blob */}
                    <div className="absolute -inset-4 bg-gradient-to-br from-primary-400/20 to-accent-400/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                    
                    {/* Rotating border effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-500 to-primary-500 rounded-2xl transform rotate-2 group-hover:rotate-3 transition-transform duration-500 opacity-80"></div>
                    
                    {/* Image container */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500 border-4 border-white">
                      <Image
                        src={step.image}
                        alt={step.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                      />
                      {/* Overlay gradient on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </div>

                {/* Content Side with Stepper */}
                <div className="w-full md:w-1/2 relative">
                  {/* Vertical Line (hidden on last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute left-8 top-24 bottom-[-64px] w-1 bg-gradient-to-b from-primary-400 via-accent-400 to-primary-300 rounded-full"></div>
                  )}

                  {/* Content Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-neutral-100 relative">
                    {/* Step Number Badge */}
                    <div className="absolute -left-4 top-8 w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 text-white flex items-center justify-center font-bold text-2xl shadow-xl border-4 border-white z-10">
                      {step.number}
                    </div>

                    <div className="pl-16">
                      {/* Icon/Badge */}
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-semibold mb-4">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Step {step.number}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4 leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-base md:text-lg text-neutral-600 leading-relaxed mb-6">
                        {step.description}
                      </p>

                      {/* CTA for first step */}
                      {index === 0 && (
                        <a
                          href="/get-started"
                          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group"
                        >
                          <span>Start Your Journey</span>
                          <svg
                            className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
};
