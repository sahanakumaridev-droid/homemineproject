'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export const Services: React.FC = () => {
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

  const services = [
    {
      title: 'Buy Property',
      description: 'Find your perfect home with our extensive listings and expert guidance.',
      icon: (
        <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      link: '/lead-form?type=buy',
      delay: '0ms',
    },
    {
      title: 'Sell Property',
      description: 'Get the best value for your property with our proven marketing strategies.',
      icon: (
        <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      link: '/sell-simple.html',
      delay: '150ms',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-white via-neutral-50 to-primary-50/30 relative overflow-hidden scroll-mt-[140px]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-primary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-accent-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Responsive Layout */}
        <div className="flex flex-col space-y-8 lg:space-y-0 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
          
          {/* Header Section - Full width on mobile, 1/3 on desktop */}
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <div
              className={`inline-block mb-4 sm:mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              <span className="inline-block px-4 py-2 sm:px-6 sm:py-3 bg-accent-100 text-accent-700 rounded-full text-sm sm:text-base font-semibold">
                What We Offer
              </span>
            </div>
            
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-display font-bold text-neutral-900 mb-4 sm:mb-6 leading-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Our Services
            </h2>
            
            <p
              className={`text-base sm:text-lg md:text-xl text-neutral-600 leading-relaxed max-w-md mx-auto lg:mx-0 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Comprehensive real estate services to meet all your property needs
            </p>
          </div>

          {/* Services Cards - Full width on mobile, 2/3 on desktop */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: service.delay }}
                >
                  <Link href={service.link} className="block h-full">
                    <div className="group relative h-full bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-neutral-100">
                      
                      {/* Gradient background on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      
                      {/* Decorative corner accent */}
                      <div className={`absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br ${service.gradient} opacity-10 rounded-bl-full transform translate-x-4 sm:translate-x-6 -translate-y-4 sm:-translate-y-6 group-hover:scale-150 transition-transform duration-500`}></div>

                      {/* Content Container */}
                      <div className="relative z-10 h-full flex flex-col">
                        
                        {/* Icon and Title Row */}
                        <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                          {/* Icon */}
                          <div className={`flex-shrink-0 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.gradient} text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                            {service.icon}
                          </div>

                          {/* Title - Mobile optimized */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-neutral-900 group-hover:text-primary-700 transition-colors duration-300 leading-tight">
                              {service.title}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="flex-1 mb-4 sm:mb-6">
                          <p className="text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        {/* CTA - Always at bottom */}
                        <div className="mt-auto">
                          <div className="flex items-center text-primary-600 font-semibold text-sm sm:text-base group-hover:text-primary-700 transition-colors duration-300">
                            <span className="mr-2">Learn More</span>
                            <svg 
                              className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-2 transition-transform duration-300" 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>

                        {/* Bottom accent line */}
                        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
