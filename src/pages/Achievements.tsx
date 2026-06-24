import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { Trophy, GraduationCap, BookOpen, Heart, Users, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const maleScholars = [
  { label: 'Nuran Scholars', value: 52, icon: BookOpen },
  { label: 'Al-Hadi Graduates', value: 65, icon: GraduationCap },
  { label: 'Saquafi Scholars', value: 7, icon: BookOpen },
  { label: 'Rabbani Graduates', value: 12, icon: GraduationCap },
  { label: 'Central University Students', value: 10, icon: Users },
  { label: 'Jamia Al Azhar, Egypt', value: 4, icon: Landmark },
  { label: 'Engineering Students', value: 5, icon: Users },
  { label: 'Mudaris Scholars', value: 11, icon: BookOpen },
  { label: 'Administration & HR', value: 52, icon: Users },
  { label: 'Teachers', value: 15, icon: GraduationCap },
  { label: 'Educational Activists', value: 22, icon: Heart },
  { label: 'Lawyers', value: 4, icon: Landmark },
];

const womenScholars = [
  { label: 'Hadiya Women Scholars', value: 475, icon: BookOpen },
  { label: 'Alima Women Scholars', value: 132, icon: GraduationCap },
  { label: 'Adawiyya Women Scholars', value: 4, icon: BookOpen },
  { label: 'Moral Teachers at International Schools', value: 7, icon: Users },
  { label: 'Online Tutors', value: 37, icon: Users },
  { label: 'Islamic Tutors in Schools & Colleges', value: 71, icon: BookOpen },
  { label: 'Zeeque & Thibyan Teachers', value: 19, icon: GraduationCap },
  { label: 'Administration, Finance & HR', value: 13, icon: Users },
  { label: 'Islamic Leaders and Social Activists', value: 27, icon: Heart },
  { label: 'Family Management Professionals', value: 625, icon: Heart },
];

export default function Achievements() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <section className="premium-section">
        <div className="premium-container pt-28 md:pt-36">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-16">
                <span className="section-label mb-4">
                  <Trophy className="size-3.5" />
                  Achievements
                </span>
                <h1 className="heading-xl text-balance mb-4">
                  Our scholars,{' '}
                  <span className="gradient-text">our pride</span>
                </h1>
                <p className="text-lg text-[#666666] leading-relaxed">
                  With ISRA's continuous contribution of well-trained young scholars and leaders to
                  society, the institution has reached several remarkable milestones. Graduates from
                  ISRA's different educational institutions have made significant contributions across
                  academia, management, science, service industry, and the corporate world.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
              <ScrollReveal delay={0.1}>
                <div className="p-6 md:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60">
                  <h2 className="text-lg font-semibold font-display text-[#1A1A1A] dark:text-[#E0E0E0] mb-6 flex items-center gap-2">
                    <GraduationCap className="size-5 text-[#000000]" />
                    Male Scholars
                  </h2>
                  <StaggerReveal className="space-y-1" stagger={0.03}>
                    {maleScholars.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={i}
                          className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/60 dark:hover:bg-[#000000]/60 transition-colors"
                          whileHover={{ x: 2 }}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="size-3.5 text-[#000000]/50 dark:text-white/50" />
                            <span className="text-sm text-[#666666]">{item.label}</span>
                          </div>
                          <span className="text-sm font-bold text-[#000000]">{item.value}</span>
                        </motion.div>
                      );
                    })}
                  </StaggerReveal>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <div className="p-6 md:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60">
                  <h2 className="text-lg font-semibold font-display text-[#1A1A1A] dark:text-[#E0E0E0] mb-6 flex items-center gap-2">
                    <Heart className="size-5 text-[#000000]" />
                    Women Scholars &amp; Social Impact
                  </h2>
                  <StaggerReveal className="space-y-1" stagger={0.03}>
                    {womenScholars.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={i}
                          className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/60 dark:hover:bg-[#000000]/60 transition-colors"
                          whileHover={{ x: 2 }}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="size-3.5 text-[#000000]/50 dark:text-white/50" />
                            <span className="text-sm text-[#666666]">{item.label}</span>
                          </div>
                          <span className="text-sm font-bold text-[#000000]">{item.value}</span>
                        </motion.div>
                      );
                    })}
                  </StaggerReveal>
                </div>
              </ScrollReveal>
            </div>

            {/* Welfare impact */}
            <ScrollReveal delay={0.2}>
              <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#000000] to-[#000000] dark:from-[#111111] dark:to-[#0A0A0A] text-white">
                <h3 className="text-base font-semibold mb-6 flex items-center gap-2">
                  <Heart className="size-5 text-[#000000] dark:text-white" />
                  Social Welfare Impact
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { value: '1400+', label: 'Employment' },
                    { value: '13000+', label: 'Food Kits' },
                    { value: '8000+', label: 'Ramadan Support' },
                    { value: '100+', label: 'Medical Support' },
                    { value: '160+', label: 'Wedding Assistance' },
                    { value: '150+', label: 'Housing Support' },
                    { value: '20+', label: 'Pensions' },
                  ].map((item, i) => (
                    <div key={i} className="text-center p-4 rounded-xl bg-white/5">
                      <div className="text-xl font-bold font-display text-[#000000] dark:text-white">{item.value}</div>
                      <div className="text-xs text-white/50 uppercase tracking-wider mt-0.5">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="text-center mt-12">
                <Link to="/admissions" className="btn-primary text-sm">
                  Begin Your Journey
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
