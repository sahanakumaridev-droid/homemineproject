import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-700 to-primary-900 text-white py-20 md:py-32">
      <div className="container-custom">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
            Find Your Dream Property with CJ Real Estate
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Your trusted partner in buying, selling, and investing in real estate. 
            Let us help you make your property dreams a reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/lead-form">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Get Started Today
              </Button>
            </Link>
            <Link href="/#services">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                Learn More
              </Button>
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-8 text-sm">
            <div>
              <div className="text-3xl font-bold">500+</div>
              <div className="text-primary-200">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-primary-200">Properties Sold</div>
            </div>
            <div>
              <div className="text-3xl font-bold">15+</div>
              <div className="text-primary-200">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
