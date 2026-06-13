'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  HeartHandshake,
  Users,
  Lightbulb,
  Globe,
  Shield,
} from 'lucide-react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';

const pillars = [
  {
    title: 'Academic Excellence',
    desc: 'World-class education blending secular knowledge with spiritual values',
    icon: GraduationCap,
  },
  {
    title: 'Moral Values',
    desc: 'Strong ethical foundation rooted in Islamic principles',
    icon: Shield,
  },
  {
    title: 'Leadership',
    desc: 'Empowering future leaders with vision and integrity',
    icon: Users,
  },
  {
    title: 'Innovation',
    desc: 'Research-driven approach to solve modern challenges',
    icon: Lightbulb,
  },
  {
    title: 'Community',
    desc: 'Inclusive programs that serve and uplift society',
    icon: HeartHandshake,
  },
  {
    title: 'Women Empowerment',
    desc: 'Special focus on educating and empowering women scholars',
    icon: Globe,
  },
];

export default function Vision2030() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <ScrollReveal>
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#C9A84C] mb-3">
              Our Vision
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-6">
              ISRA Vision 2030
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#666666] leading-relaxed">
              Envisioning a holistic educational environment producing
              intellectually capable, spiritually well-rooted, and socially
              responsible individuals ready to meet the challenges of a rapidly
              changing world.
            </p>
          </ScrollReveal>
        </div>

        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          stagger={0.1}
          delay={0.2}
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={i}
                className="p-6 hover:shadow-lg transition-shadow duration-300 border-0 bg-white group"
              >
                <motion.div
                  className="w-14 h-14 bg-[#1B4332]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1B4332] transition-colors duration-300"
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-7 h-7 text-[#1B4332] group-hover:text-white transition-colors duration-300" />
                </motion.div>
                <h3 className="text-xl font-semibold font-display text-[#1A1A1A] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </Card>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
