import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Background Image - USA Real Estate Home */}
      <div className="absolute inset-0">
        {/* Normal American Family Home Image from Unsplash */}
        <Image
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80"
          alt="Beautiful American Family Home"
          fill
          className="object-cover"
          priority
          quality={90}
        />

        {/* Premium Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        
        {/* Accent Elements */}
        <div className="absolute top-0 left-0 w-2 h-40 bg-gradient-to-b from-accent-500 via-accent-600 to-transparent" />
        <div className="absolute bottom-0 right-0 w-40 h-2 bg-gradient-to-l from-accent-500 via-accent-600 to-transparent" />
        
        {/* Glowing Orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="container-custom">
          <div className="max-w-4xl">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-white tracking-wide">🏡 Trusted Real Estate Services Across America</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight text-white drop-shadow-2xl">
              Find Your Perfect Home with{' '}
              <span className="inline-flex items-baseline gap-1">
                <span className="text-primary-400">Home</span>
                <span className="text-accent-500">Mine</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl lg:text-3xl mb-10 text-gray-200 font-light max-w-3xl drop-shadow-lg">
              Your trusted partner in buying, selling, and renting homes across the United States. 
              We help families find the right place to call home.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/lead-form">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="w-full sm:w-auto shadow-2xl hover:shadow-accent-500/50 hover:scale-105 transition-all duration-300 text-lg px-8 py-6"
                >
                  <span className="flex items-center gap-2">
                    Get Started Today
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Button>
              </Link>
              <Link href="/#services">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-900 transition-all duration-300 text-lg px-8 py-6"
                >
                  Explore Properties
                </Button>
              </Link>
            </div>

            {/* Stats with Premium Glass Design */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl">
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">500+</div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Happy Clients</div>
              </div>
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">1000+</div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Properties Sold</div>
              </div>
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">15+</div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-white/70 animate-bounce z-10">
        <span className="text-xs font-medium uppercase tracking-wider">Scroll Down</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};
