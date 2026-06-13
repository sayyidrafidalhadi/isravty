import HeroSection from '@/components/features/home/hero-section';
import LegacyBanner from '@/components/features/home/legacy-banner';
import AboutSnippet from '@/components/features/home/about-snippet';
import Vision2030 from '@/components/features/home/vision-2030';
import InstitutionsGrid from '@/components/features/home/institutions-grid';
import WhyChooseISRA from '@/components/features/home/why-choose-isra';
import SubscribeCTA from '@/components/features/home/subscribe-cta';

export default function Home() {
  return (
    <>
      <HeroSection />
      <LegacyBanner />
      <AboutSnippet />
      <Vision2030 />
      <InstitutionsGrid />
      <WhyChooseISRA />
      <SubscribeCTA />
    </>
  );
}
