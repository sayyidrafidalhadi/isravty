import HeroSection from '@/components/features/home/hero-section';
import LegacyBanner from '@/components/features/home/legacy-banner';
import AboutSnippet from '@/components/features/home/about-snippet';
import AchievementsCarousel from '@/components/features/home/achievements-carousel';
import StatsSection from '@/components/features/home/stats-section';
import AlumniSection from '@/components/features/home/alumni-section';
import InstitutionsGrid from '@/components/features/home/institutions-grid';
import ActivitiesSection from '@/components/features/home/activities-section';
import Vision2030 from '@/components/features/home/vision-2030';
import NewsSlider from '@/components/features/home/news-slider';
import WhyChooseISRA from '@/components/features/home/why-choose-isra';
import DonateSection from '@/components/features/home/donate-section';
import EnquirySection from '@/components/features/home/enquiry-section';
import SubscribeCTA from '@/components/features/home/subscribe-cta';

export default function Home() {
  return (
    <>
      <HeroSection />
      <LegacyBanner />
      <AboutSnippet />
      <AchievementsCarousel />
      <StatsSection />
      <AlumniSection />
      <InstitutionsGrid />
      <ActivitiesSection />
      <Vision2030 />
      <NewsSlider />
      <WhyChooseISRA />
      <DonateSection />
      <EnquirySection />
      <SubscribeCTA />
    </>
  );
}
