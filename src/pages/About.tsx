import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { Quote, Target, Eye, Heart, BookOpen, Award, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const values = [
  { label: 'Faith', desc: 'Rooted in Islamic principles and spiritual values', icon: Heart },
  { label: 'Knowledge', desc: 'Commitment to academic and spiritual learning', icon: BookOpen },
  { label: 'Service', desc: 'Dedicated to community welfare and social development', icon: Users },
  { label: 'Excellence', desc: 'Striving for the highest standards in all endeavors', icon: Award },
];

const timeline = [
  { year: '2009', event: 'ISRA registered under Indian Trust Act', desc: 'Founded with a vision to create holistic educational opportunities blending contemporary and Islamic knowledge.' },
  { year: '2010', event: 'First educational programs launched', desc: 'Began offering foundational Islamic and academic programs to the local community.' },
  { year: '2012', event: 'Residential madrassa and higher secondary', desc: 'Expanded with residential facilities and higher secondary education programmes.' },
  { year: '2020', event: 'Vision 2030 and major expansions', desc: 'Civil Service Training Centre, Tech at School, and multiple new initiatives launched.' },
  { year: '2023', event: '16 development projects unveiled', desc: 'ISRA Vision 2030 roadmap established with 16 major projects for comprehensive development.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero */}
      <section className="premium-section pb-0">
        <div className="premium-container pt-28 md:pt-36">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="section-label mb-4">About ISRA</span>
              <h1 className="heading-xl text-balance mb-6">
                Islamic Service{' '}
                <span className="gradient-text">&amp; Research Academy</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-lg md:text-xl text-[#666666] leading-relaxed max-w-3xl text-pretty mb-4">
                A multi-institutional educational and charitable organization located in
                Vatanappally, Thrissur District, Kerala — dedicated to shaping well-rounded
                individuals intellectually, spiritually, and socially since 2009.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-base text-[#8A8A8A] dark:text-[#777777] leading-relaxed max-w-2xl text-pretty">
                ISRA has grown beyond the boundaries of education to become a comprehensive
                social and humanitarian movement, providing diverse educational opportunities
                from foundational to advanced levels while engaging in numerous social welfare
                projects.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* General Secretary Message */}
      <section className="premium-section">
        <div className="premium-container">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              <div className="relative p-8 md:p-12 rounded-2xl bg-gradient-to-br from-[#FAFAFA] to-white dark:to-black border border-[#E5E5E5]">
                <Quote className="size-10 text-[#000000]/5 dark:text-white/10 absolute top-6 left-6" />
                <div className="relative z-10">
                  <span className="section-label mb-4">Leadership</span>
                  <h2 className="heading-lg mb-6">Message from the General Secretary</h2>
                  <div className="space-y-4">
                    <p className="text-base text-[#666666] leading-relaxed italic">
                      &ldquo;It gives me great pleasure to present this institution to you.
                      ISRA has grown from a humble beginning into a vibrant educational and
                      humanitarian movement. Our journey has been one of faith, dedication,
                      and tireless service to humanity. Every student who passes through our
                      institutions carries with them not just knowledge, but a deep sense of
                      responsibility towards society.
                    </p>
                    <p className="text-base text-[#666666] leading-relaxed italic">
                      Our Vision 2050 aims at establishing ISRA as a globally recognized center
                      of educational excellence while remaining deeply rooted in our Islamic
                      values and cultural heritage. I invite you to join us in this noble
                      mission of shaping generations and transforming lives.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#E5E5E5]">
                    <div className="size-12 rounded-full bg-gradient-to-br from-[#000000] to-[#000000] dark:from-[#111111] dark:to-[#0A0A0A] flex items-center justify-center text-white dark:text-black font-bold font-display text-lg">
                      SH
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0]">Sayyid Hussain Al Aidaroos</p>
                      <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">General Secretary, ISRA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="premium-section bg-[#FAFAFA]">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-xl mb-12">
                <span className="section-label mb-4">Our Values</span>
                <h2 className="heading-lg text-balance mb-4">
                  Principles that guide us
                </h2>
              </div>
            </ScrollReveal>
            <StaggerReveal className="grid grid-cols-1 md:grid-cols-4 gap-4" stagger={0.08}>
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={i}
                    className="p-6 rounded-2xl bg-white dark:bg-black border border-[#E5E5E5]/60 dark:border-[#222222]/60 hover:border-[#000000]/10 dark:hover:border-white/10 transition-all duration-500"
                    whileHover={{ y: -3 }}
                  >
                    <div className="size-10 rounded-xl bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center mb-4">
                      <Icon className="size-5 text-[#000000]" />
                    </div>
                    <h3 className="text-base font-semibold font-display text-[#1A1A1A] dark:text-[#E0E0E0] mb-2">{v.label}</h3>
                    <p className="text-sm text-[#666666]">{v.desc}</p>
                  </motion.div>
                );
              })}
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="premium-section">
        <div className="premium-container">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="max-w-xl mb-12">
                <span className="section-label mb-4">Our Journey</span>
                <h2 className="heading-lg text-balance mb-4">
                  A legacy of growth
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-0">
              {timeline.map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.06}>
                  <div className="flex gap-6 group">
                    <div className="flex flex-col items-center">
                      <div className="size-4 rounded-full bg-[#000000] dark:bg-white ring-4 ring-white dark:ring-[#000000] shrink-0" />
                      {i < timeline.length - 1 && (
                        <div className="w-px flex-1 bg-gradient-to-b from-[#000000]/15 dark:from-white/15 to-transparent" />
                      )}
                    </div>
                    <div className="pb-8 -mt-1">
                      <span className="text-xs font-bold text-[#000000] uppercase tracking-wider">
                        {item.year}
                      </span>
                      <h3 className="text-base font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mt-1 mb-1">{item.event}</h3>
                      <p className="text-sm text-[#8A8A8A] dark:text-[#777777] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision 2050 */}
      <section className="premium-section bg-gradient-to-br from-[#000000] to-[#000000] dark:from-[#111111] dark:to-[#0A0A0A]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#000000]/5 dark:bg-white/10 rounded-full blur-[100px]" />
        </div>
        <div className="premium-container relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="section-label section-label-gold mb-4">Vision 2050</span>
              <h2 className="heading-xl text-white text-balance mb-6">
                Shaping the next generation
              </h2>
              <p className="text-base md:text-lg text-white/60 leading-relaxed mb-8 max-w-2xl mx-auto">
                ISRA Vision 2050 aims at establishing the institution as a globally recognized
                center of educational excellence while remaining deeply rooted in Islamic values
                and cultural heritage.
              </p>
              <Link to="/admissions" className="btn-primary inline-flex text-sm">
                Be Part of Our Future
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
