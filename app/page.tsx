import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { UnderstandValue } from '@/components/sections/UnderstandValue';
import { SavingsCalculator } from '@/components/sections/SavingsCalculator';
import { ClosedDeals } from '@/components/sections/ClosedDeals';
import { MaxExposure } from '@/components/sections/MaxExposure';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';

export default function Home() {
  return (
    <>
      <Hero />
      <UnderstandValue />
      <SavingsCalculator />
      <ClosedDeals />
      <Services />
      <MaxExposure />
      <WhyUs />
      <Testimonials />
      <HowItWorks />
      <FAQ />
    </>
  );
}
