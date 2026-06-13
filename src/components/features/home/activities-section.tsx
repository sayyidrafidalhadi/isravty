'use client';

import {
  Calendar,
  GraduationCap,
  Users,
  Trophy,
  HeartHandshake,
  Mic,
  Lightbulb,
} from 'lucide-react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const upcomingEvents = [
  {
    date: 'May 29, 2026',
    title: 'Ice Break',
    desc: 'Annual inter-batch cultural gathering and talent showcase.',
    icon: GraduationCap,
  },
  {
    date: 'Aug 14, 2026',
    title: 'Vulidal Habeeb',
    desc: 'Traditional Islamic arts and heritage celebration event.',
    icon: Mic,
  },
  {
    date: 'Sep 22, 2026',
    title: 'Rendezvous',
    desc: 'Grand academic and cultural fest with inter-college participation.',
    icon: Users,
  },
];

const highlightChips = [
  { label: 'Academic Expos', icon: Lightbulb },
  { label: 'Cultural Meets', icon: Users },
  { label: 'Sports Events', icon: Trophy },
  { label: 'Community Service', icon: HeartHandshake },
  { label: 'Public Speaking', icon: Mic },
  { label: 'Innovation Labs', icon: GraduationCap },
];

export default function ActivitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <ScrollReveal>
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#C9A84C] mb-3">
              Life at Isra
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A]">
              Why Isra ?
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* Featured: Brainiacs */}
          <ScrollReveal delay={0.2}>
            <Card className="relative overflow-hidden border-0 min-h-[400px] bg-gradient-to-br from-[#1B4332] to-[#0d3b1e] group">
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />
              <div className="relative z-10 p-8 flex flex-col justify-end h-full min-h-[400px]">
                <Badge variant="outline" className="w-fit text-[#C9A84C] border-[#C9A84C] bg-transparent mb-4">
                  <Lightbulb className="w-3 h-3 mr-1" />
                  Science Fest
                </Badge>
                <h3 className="text-3xl font-display font-bold text-white mb-3">
                  Brainiacs 3.0
                </h3>
                <p className="text-white/80 text-sm mb-4 max-w-md">
                  The annual science festival showcasing innovation, research, and
                  scientific curiosity among students.
                </p>
                <div className="inline-flex items-center gap-2 text-sm text-[#C9A84C] font-medium bg-white/10 rounded-full px-4 py-1.5 w-fit">
                  <Calendar className="w-4 h-4" />
                  April 28-30, 2026
                </div>
              </div>
            </Card>
          </ScrollReveal>

          {/* Upcoming Events */}
          <ScrollReveal delay={0.3}>
            <Card className="p-6 border-0 bg-[#FAFAF9] h-full">
              <h3 className="text-xl font-display font-semibold text-[#1A1A1A] mb-6">
                Upcoming Events
              </h3>
              <div className="flex flex-col gap-5">
                {upcomingEvents.map((event, i) => {
                  const Icon = event.icon;
                  return (
                    <div
                      key={i}
                      className="flex gap-4 items-start pb-5 border-b border-[#1A1A1A]/10 last:border-b-0 last:pb-0"
                    >
                      <div className="w-10 h-10 bg-[#1B4332]/10 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#1B4332]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs text-[#C9A84C] font-semibold">
                          {event.date}
                        </span>
                        <h4 className="text-sm font-semibold text-[#1A1A1A] mt-0.5">
                          {event.title}
                        </h4>
                        <p className="text-xs text-[#666666] mt-0.5 leading-relaxed">
                          {event.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </ScrollReveal>
        </div>

        {/* Highlight chips */}
        <StaggerReveal
          className="flex flex-wrap justify-center gap-3"
          stagger={0.08}
          delay={0.3}
        >
          {highlightChips.map((chip, i) => {
            const Icon = chip.icon;
            return (
              <div
                key={i}
                className="inline-flex items-center gap-2 bg-[#1B4332]/5 text-[#1B4332] rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <Icon className="w-4 h-4" />
                {chip.label}
              </div>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
