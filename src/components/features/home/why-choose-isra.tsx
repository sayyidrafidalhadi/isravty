'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';

const features = [
  {
    title: 'Experienced Mentors and Scholars',
    desc: 'Learn from dedicated educators with deep knowledge and expertise in Islamic and secular sciences.',
  },
  {
    title: 'Strong Focus on Leadership and Character Building',
    desc: 'Develop leadership skills and strong moral character through comprehensive training programs.',
  },
  {
    title: 'Community-Centered Programs',
    desc: 'Engage in programs that make a positive impact on society and serve the community.',
  },
  {
    title: 'Research-Driven Educational Approach',
    desc: 'Combine traditional knowledge with modern research methodologies for holistic learning.',
  },
  {
    title: 'Positive and Inspiring Learning Environment',
    desc: 'Study in a supportive and motivating atmosphere that nurtures growth and excellence.',
  },
];

export default function WhyChooseISRA() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Why Choose ISRA?
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-12 text-center max-w-2xl mx-auto">
            What makes ISRA the preferred choice for quality education
          </p>
        </ScrollReveal>

        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
          stagger={0.12}
          delay={0.1}
        >
          {features.map((feature, i) => (
            <Card
              key={i}
              className="p-6 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 border-0 bg-[#FAFAF9]"
            >
              <div className="w-14 h-14 bg-[#1B4332] rounded-full flex items-center justify-center mx-auto mb-5">
                <span className="text-white text-2xl font-bold">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-base font-semibold font-display text-[#1A1A1A] mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                {feature.desc}
              </p>
            </Card>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
