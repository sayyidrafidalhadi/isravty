import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { Trophy, GraduationCap, BookOpen, Heart, Users, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const testimonial = {
  quote: "ISRA gave me the foundation to pursue my passion for Islamic scholarship. Today, I give back by teaching the next generation of leaders, carrying forward the values instilled in me.",
  author: 'Dr. Sarah Khan',
  role: 'Alumna & Professor of Islamic Studies',
};

export default function AchievementsSection() {
  return (
    <section className="premium-section bg-white dark:bg-black">
      <div className="premium-container">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
              <div className="max-w-xl">
                <span className="section-label mb-4">Student Success</span>
                <h2 className="heading-lg text-balance mb-4">
                  Our graduates, our pride
                </h2>
                <p className="text-[#666666] leading-relaxed">
                  ISRA graduates have made significant contributions across academia,
                  management, science, service industry, and the corporate world.
                </p>
              </div>
              <Link
                to="/achievements"
                className="btn-ghost shrink-0 text-sm !px-5 !py-2.5"
              >
                View All Achievements
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
            {/* Scholar stats - takes 3 cols */}
            <div className="lg:col-span-3">
              <StaggerReveal className="grid grid-cols-2 sm:grid-cols-3 gap-3" stagger={0.04}>
                {[
                  { label: 'Nuran Scholars', value: 52, icon: BookOpen },
                  { label: 'Al-Hadi Graduates', value: 65, icon: GraduationCap },
                  { label: 'Hadiya Women Scholars', value: 475, icon: Heart },
                  { label: 'Alima Women Scholars', value: 132, icon: BookOpen },
                  { label: 'Central University Students', value: 10, icon: Users },
                  { label: 'Administration & HR', value: 52, icon: Users },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="size-3.5 text-[#000000]" />
                        <span className="text-xs text-[#8A8A8A] dark:text-[#777777]">{item.label}</span>
                      </div>
                      <div className="text-2xl font-bold font-display text-[#000000]">
                        {item.value}
                      </div>
                    </motion.div>
                  );
                })}
              </StaggerReveal>
            </div>

            {/* Testimonial - takes 2 cols */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.15}>
                <div className="h-full p-6 md:p-8 rounded-2xl bg-[#000000] dark:bg-[#111111] text-white flex flex-col justify-between">
                  <Quote className="size-8 text-white/20 mb-4" />
                  <p className="text-sm md:text-base leading-relaxed text-white/80 italic mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.author}</p>
                    <p className="text-xs text-white/50">{testimonial.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Welfare impact row */}
          <ScrollReveal>
            <div className="p-6 md:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                <Heart className="size-6 text-[#000000]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0]">Social Welfare Impact</h3>
                  <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">
                    Beyond academics, ISRA's welfare initiatives have touched thousands of lives
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: '1400+', label: 'Employment Generated' },
                  { value: '13000+', label: 'Food Kits Distributed' },
                  { value: '8000+', label: 'Ramadan Support Kits' },
                  { value: '100+', label: 'Medical Support Cases' },
                ].map((item, i) => (
                  <div key={i} className="text-center p-3 rounded-xl bg-white/60 dark:bg-[#000000]/60">
                    <div className="text-xl font-bold font-display text-[#000000]">{item.value}</div>
                    <div className="text-[10px] text-[#8A8A8A] dark:text-[#777777] uppercase tracking-wider mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
