'use client';

import { useRef, useState, useEffect } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { BarChart3, TrendingUp } from 'lucide-react';

const stats = [
  { value: 15, label: 'International Institutes' },
  { value: 11, label: 'Mudarris' },
  { value: 89, label: 'Faculties' },
  { value: 743, label: 'Islamic Scholars' },
  { value: 647, label: 'Social Activists' },
  { value: 69, label: 'Administrators & HR' },
  { value: 23, label: 'Post Graduates' },
  { value: 33, label: 'Hafiz Scholars' },
  { value: 15, label: 'Technocrats' },
  { value: 4, label: 'Lawyers' },
  { value: 200, label: 'Social Workers' },
  { value: 150, label: 'Current Students' },
];

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold font-display text-[#1B4332] mb-1 tabular-nums">
      {count}+
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAF9] py-20">
      <div className="absolute inset-0 islamic-pattern opacity-20" />
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A84C]/10 text-[#C9A84C] text-xs font-semibold tracking-widest uppercase mb-4 border border-[#C9A84C]/20">
              <BarChart3 className="size-3.5" />
              Impact
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              A glimpse of the growing ISRA family and its expanding reach across the globe.
            </p>
          </div>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.06}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          itemClassName=""
        >
          {stats.map((stat, i) => (
            <Card
              key={i}
              className="bg-white/80 backdrop-blur-sm border-0 shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="relative">
                <div className="absolute -top-2 -right-2 size-8 rounded-full bg-[#C9A84C]/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <TrendingUp className="size-4 text-[#C9A84C]" />
                </div>
                <AnimatedCounter target={stat.value} />
                <div className="text-sm text-[#666666] font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </Card>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
