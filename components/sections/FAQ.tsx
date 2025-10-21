'use client';

import React, { useEffect, useRef, useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  icon: string;
  gradient: string;
}

export const FAQ: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const faqs: FAQItem[] = [
    {
      question: 'Is HomeMine Real Estate really free?',
      answer:
        'Yes, 100% free! HomeMine Real Estate costs you nothing. We connect you with top-rated agents at no charge. For sellers, our partner agents offer a special 1.5% listing fee (with a $3,000 minimum) — about half the typical rate. Agents pay us only after your home closes, so there\'s zero risk or obligation to you.',
      icon: '💰',
      gradient: 'from-green-400 to-emerald-600',
    },
    {
      question: 'How fast can I connect with an agent?',
      answer:
        'Lightning fast! Get matched with qualified local agents in minutes. After completing our quick form, our Concierge Team reaches out almost immediately. We\'re available 7 days a week, and most clients are speaking with their matched agent within 24 hours. Need to talk now? We\'re ready when you are.',
      icon: '⚡',
      gradient: 'from-blue-400 to-indigo-600',
    },
    {
      question: 'What if I don\'t like my matched agent?',
      answer:
        'No problem at all! Your satisfaction is our priority. If you\'re not completely happy with your matched agent, just let us know and we\'ll connect you with someone new at no cost. There\'s zero obligation to work with any agent we introduce. You can switch anytime before signing a contract — we want you to feel 100% confident.',
      icon: '🤝',
      gradient: 'from-purple-400 to-pink-600',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-neutral-900 relative overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-600/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div
            className={`inline-block mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-primary-500/20 to-accent-500/20 backdrop-blur-sm text-white border border-white/20 rounded-full text-sm font-semibold">
              ❓ Common Questions
            </span>
          </div>
          <h2
            className={`text-4xl md:text-6xl font-display font-bold text-white mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            Got Questions?
            <span className="block mt-2 bg-gradient-to-r from-primary-400 via-accent-400 to-purple-400 bg-clip-text text-transparent">
              We've Got Answers
            </span>
          </h2>
          <p
            className={`text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            Everything you need to know about working with HomeMine Real Estate
          </p>
        </div>

        {/* FAQ Cards Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div
                onClick={() => toggleFAQ(index)}
                className={`h-full bg-white/5 backdrop-blur-sm rounded-2xl p-8 cursor-pointer transition-all duration-500 border-2 group hover:scale-105 ${
                  openIndex === index
                    ? 'border-white/40 bg-white/10 shadow-2xl shadow-primary-500/20'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Icon with gradient background */}
                <div className="mb-6">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${faq.gradient} shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                  >
                    <span className="text-3xl">{faq.icon}</span>
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors duration-300">
                  {faq.question}
                </h3>

                {/* Answer - Expandable */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-base text-neutral-300 leading-relaxed mb-4">
                    {faq.answer}
                  </p>
                </div>

                {/* Toggle indicator */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <span className="text-sm text-neutral-400 font-medium">
                    {openIndex === index ? 'Click to collapse' : 'Click to expand'}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 ${
                      openIndex === index ? 'rotate-180 bg-primary-500' : 'group-hover:bg-white/20'
                    }`}
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-gradient-to-r from-primary-600/20 via-accent-600/20 to-purple-600/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Still have questions?
            </h3>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
              Our team is ready to help you 7 days a week. Get personalized answers and start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/get-started"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group"
              >
                <span>Get Started Free</span>
                <svg
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <a
                href="tel:+13106587060"
                className="inline-flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/20 hover:border-white/40 transition-all duration-300 group"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call Us Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
