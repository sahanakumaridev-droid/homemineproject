import { Hero } from '@/components/sections/Hero';
import { TopAgents } from '@/components/sections/TopAgents';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { TrustedBrands } from '@/components/sections/TrustedBrands';
import { FAQ } from '@/components/sections/FAQ';
import { CallToAction } from '@/components/sections/CallToAction';

export default function Home() {
  return (
    <>
      <Hero />
      <TopAgents />
      <HowItWorks />
      <Services />
      <WhyUs />
      <Testimonials />
      <TrustedBrands />
      <FAQ />
      <CallToAction />
    </>
  );
}
