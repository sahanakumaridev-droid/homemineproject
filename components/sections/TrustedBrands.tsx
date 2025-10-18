'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export const TrustedBrands: React.FC = () => {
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

  const brands = [
    {
      name: 'COMPASS',
      style: 'tracking-[0.3em] font-light text-[#4A90E2]',
      size: 'text-lg',
    },
    {
      name: 'BERKSHIRE\nHATHAWAY',
      style: 'font-serif text-[#003B5C] leading-tight',
      size: 'text-xs',
      multiline: true,
    },
    {
      name: 'KW',
      subtitle: 'KELLER WILLIAMS',
      style: 'font-bold text-[#D4002A]',
      size: 'text-2xl',
    },
    {
      name: 'Long & Foster',
      style: 'font-serif text-[#1B4B8C]',
      size: 'text-sm',
    },
    {
      name: 'eXp',
      hasIcon: true,
      style: 'font-bold text-[#0066B2]',
      size: 'text-lg',
    },
    {
      name: 'Douglas Elliman',
      hasIcon: true,
      style: 'font-serif text-[#1C5C8E]',
      size: 'text-xs',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 relative overflow-hidden border-y border-neutral-100"
    >
      {/* Subtle animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-200 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary-400"></div>
              <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary-400"></div>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-2">
              We Work with Trusted Brands
            </h2>
            <p className="text-base text-neutral-600">
              Partnering with the nation's leading real estate brokerages
            </p>
          </div>
        </div>

        {/* Brands Carousel/Grid */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative">
            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

            {/* Brands Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 px-4">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="group relative w-full h-20 flex items-center justify-center px-4 py-3 bg-white rounded-lg hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-neutral-200">
                    {/* Brand Logo */}
                    <div className="relative w-full h-full flex items-center justify-center gap-2 opacity-50 group-hover:opacity-100 transition-all duration-300">
                      {brand.hasIcon && (
                        <div className="flex-shrink-0">
                          {brand.name === 'eXp' ? (
                            <div className="w-8 h-8 rounded-full bg-[#0066B2] flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-full border-2 border-[#1C5C8E]"></div>
                          )}
                        </div>
                      )}
                      <div className="flex flex-col items-center justify-center text-center">
                        {brand.multiline ? (
                          brand.name.split('\n').map((line, i) => (
                            <div
                              key={i}
                              className={`${brand.style} ${brand.size} ${
                                i === 1 ? 'font-bold' : ''
                              }`}
                            >
                              {line}
                            </div>
                          ))
                        ) : (
                          <>
                            <div className={`${brand.style} ${brand.size} whitespace-nowrap`}>
                              {brand.name}
                            </div>
                            {brand.subtitle && (
                              <div className="text-[8px] text-[#D4002A] tracking-wider mt-0.5">
                                {brand.subtitle}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats/Trust Indicators */}
        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-semibold">10,000+ Verified Agents</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-neutral-300"></div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold">4.9/5 Average Rating</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-neutral-300"></div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 9a1 1 0 000 2h4a1 1 0 100-2H8z" />
            </svg>
            <span className="font-semibold">Nationwide Coverage</span>
          </div>
        </div>
      </div>
    </section>
  );
};
