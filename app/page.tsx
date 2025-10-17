import { Hero } from '@/components/sections/Hero';
import { TopAgents } from '@/components/sections/TopAgents';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { Testimonials } from '@/components/sections/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <TopAgents />
      <Services />
      <WhyUs />
      <Testimonials />
      
      <section id="contact" className="py-20 bg-neutral-900 text-white scroll-mt-[140px]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Take the first step towards finding your dream property. 
            Fill out our quick form and we'll be in touch shortly.
          </p>
          <a
            href="/lead-form"
            className="inline-block bg-accent-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-600 transition-colors"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </>
  );
}
