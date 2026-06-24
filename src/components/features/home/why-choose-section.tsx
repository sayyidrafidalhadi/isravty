import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Heart,
  Microscope,
  Globe,
  Award,
} from 'lucide-react';

const differentiators = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    desc: 'World-class education blending secular knowledge with spiritual values across 10+ specialized institutions.',
  },
  {
    icon: Users,
    title: 'Expert Mentorship',
    desc: '47 dedicated staff members providing personalized guidance and mentoring to every student.',
  },
  {
    icon: Heart,
    title: 'Women Empowerment',
    desc: 'Specialized programs for women\'s education including Hadiya, Alima, and Adawiyya courses serving hundreds of scholars.',
  },
  {
    icon: Microscope,
    title: 'Innovation & Research',
    desc: 'Civil Service Training Centre, Tech at School, and research centres fostering innovation and critical thinking.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    desc: 'Students pursuing studies at Jamia Al Azhar, Egypt, central universities, and international institutions.',
  },
  {
    icon: Award,
    title: 'Proven Outcomes',
    desc: '450+ students, 52 Nuran scholars, 475 Hadiya women scholars, and 1400+ employment generated through our programs.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="premium-section bg-[#FAFAFA]">
      <div className="premium-container">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="max-w-xl mb-16">
              <span className="section-label mb-4">Why ISRA</span>
              <h2 className="heading-lg text-balance mb-4">
                A tradition of excellence
              </h2>
              <p className="text-[#666666] leading-relaxed">
                What sets ISRA apart is not just our comprehensive academic programs,
                but our unwavering commitment to developing the complete individual
                through a unique blend of contemporary and classical education.
              </p>
            </div>
          </ScrollReveal>

          <StaggerReveal
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            stagger={0.06}
          >
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  className="group p-6 md:p-7 rounded-2xl bg-white dark:bg-black border border-[#E5E5E5]/60 dark:border-[#222222]/60 hover:border-[#000000]/10 dark:hover:border-white/10 transition-all duration-500"
                  whileHover={{ y: -3 }}
                >
                  <div className="size-10 rounded-xl bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center mb-4 group-hover:bg-[#000000]/10 dark:group-hover:bg-white/10 transition-colors">
                    <Icon className="size-5 text-[#000000]" />
                  </div>
                  <h3 className="text-base font-semibold font-display text-[#1A1A1A] dark:text-[#E0E0E0] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
