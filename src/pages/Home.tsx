import HeroSection from '@/components/features/home/hero-section';
import PhilosophySection from '@/components/features/home/philosophy-section';
import WhyChooseSection from '@/components/features/home/why-choose-section';
import ProgramsSection from '@/components/features/home/programs-section';
import AdmissionsSection from '@/components/features/home/admissions-section';
import AchievementsSection from '@/components/features/home/achievements-section';
import CTASection from '@/components/features/home/cta-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <WhyChooseSection />
      <ProgramsSection />
      <AdmissionsSection />
      <AchievementsSection />
      <CTASection />
    </>
  );
}
