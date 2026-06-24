import { motion } from 'framer-motion';
import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { Target, Eye, Heart, BookOpen } from 'lucide-react';

const philosophyItems = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To produce intellectually capable, spiritually well-rooted, and socially responsible individuals by blending academic excellence with moral values, innovation, and leadership qualities.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'A globally recognized center of educational excellence that sets the benchmark for holistic education, community transformation, and spiritual development worldwide.',
  },
  {
    icon: Heart,
    title: 'Core Values',
    text: 'Faith, Knowledge, Service, and Excellence — guiding every aspect of our educational philosophy and community engagement.',
  },
  {
    icon: BookOpen,
    title: 'Educational Philosophy',
    text: 'We believe in nurturing the complete individual — intellectually, spiritually, and socially — creating graduates who excel academically while remaining deeply rooted in their values.',
  },
];

export default function PhilosophySection() {
  return (
    <section className="premium-section bg-white dark:bg-black">
      <div className="premium-container">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="max-w-xl mb-16">
              <span className="section-label mb-4">Our Foundation</span>
              <h2 className="heading-lg text-balance mb-4">
                Guided by purpose, driven by values
              </h2>
              <p className="text-[#666666] leading-relaxed">
                Since 2009, ISRA has been dedicated to creating a holistic educational
                environment that nurtures the complete individual — intellectually,
                spiritually, and socially.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {philosophyItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <motion.div
                    className="group p-6 md:p-8 rounded-2xl bg-[#FAFAFA] hover:bg-white dark:hover:bg-[#0A0A0A] border border-[#E5E5E5] hover:border-[#000000]/10 dark:hover:border-white/10 transition-all duration-500"
                    whileHover={{ y: -2 }}
                  >
                    <div className="size-10 rounded-xl bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center mb-4 group-hover:bg-[#000000]/10 dark:group-hover:bg-white/10 transition-colors">
                      <Icon className="size-5 text-[#000000]" />
                    </div>
                    <h3 className="heading-md mb-2">{item.title}</h3>
                    <p className="text-sm text-[#666666] leading-relaxed">
                      {item.text}
                    </p>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
