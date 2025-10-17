'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/Card';

export const TopAgents: React.FC = () => {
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

  const features = [
    {
      number: '01',
      title: 'Work with Trusted Local Experts',
      description:
        'Homemine Real Estate connects you with top-rated agents across the country from leading brands. Every agent is carefully vetted and must maintain strong reviews to remain part of our network.',
      icon: '🏆',
      color: 'from-blue-500 to-blue-600',
      delay: '0ms',
    },
    {
      number: '02',
      title: 'Save More When You Sell Home',
      description:
        'These agents have agreed to offer Clever customers our special rate: just a 1.5% listing fee ($3,000 minimum). You get top-producers for half their typical fee. Clever sellers save $7,000 on average!',
      icon: '💰',
      color: 'from-green-500 to-green-600',
      delay: '150ms',
    },
    {
      number: '03',
      title: 'Free. Fast. No Obligation.',
      description:
        'Get matched with local agents in just minutes. Compare options, choose your best fit, or walk away anytime. HomeMine\'s service is completely free — our agents only pay us once your home is sold.',
      icon: '⚡',
      color: 'from-purple-500 to-purple-600',
      delay: '300ms',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-gradient-to-br from-neutral-50 via-white to-primary-50 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-block mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
              Why Choose Us
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            Top Agents. Fair Rates. No Stress.
          </h2>
          <p
            className={`text-xl text-neutral-600 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            Experience the difference with our carefully curated network of real estate professionals
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: feature.delay }}
            >
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 font-bold text-sm group-hover:bg-primary-100 group-hover:text-primary-600 transition-all duration-300">
                  {feature.number}
                </div>

                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div className={`absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r ${feature.color} rounded-full transform origin-left group-hover:scale-x-150 transition-transform duration-300`}></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center text-primary-600 font-semibold opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                  <span className="mr-2">Learn more</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div
          className={`mt-16 bg-white rounded-2xl shadow-lg p-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                <span className="counter" data-target="10000">10,000+</span>
              </div>
              <div className="text-sm text-neutral-600 font-medium">Verified Agents</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                <span className="counter" data-target="7000">$7,000</span>
              </div>
              <div className="text-sm text-neutral-600 font-medium">Average Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                <span className="counter" data-target="98">98%</span>
              </div>
              <div className="text-sm text-neutral-600 font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-600 mb-2">
                <span className="counter" data-target="24">24/7</span>
              </div>
              <div className="text-sm text-neutral-600 font-medium">Support Available</div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="/lead-form"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group"
          >
            <span>Get Matched with Top Agents</span>
            <svg
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
