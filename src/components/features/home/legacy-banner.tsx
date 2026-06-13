'use client';

import { ScrollReveal, ParallaxSection } from '@/hooks/use-gsap-animations';
import { Separator } from '@/components/ui/separator';
import { Card } from '@/components/ui/card';

export default function LegacyBanner() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAF9] py-20">
      <div className="absolute inset-0 islamic-pattern opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#C9A84C] mb-3">
              Founded 2009
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-6">
              Two Decades of Educational Legacy
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#666666] mb-10 leading-relaxed max-w-3xl mx-auto">
              Nestled in the picturesque environment of Vatanappally, Thrissur,
              ISRA is a sought-after destination for all-round educational and
              social activities. With multidisciplinary courses that combine
              secular and spiritual education, ISRA brings up a generation of
              well-trained scholars — especially women — ready to take on the
              challenges of the modern world.
            </p>
          </ScrollReveal>

          <Separator className="mb-10" />

          <ScrollReveal delay={0.3}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { value: '2009', label: 'Founded' },
                { value: 'Thrissur', label: 'Location' },
                { value: 'Vatanappally', label: 'Neighborhood' },
              ].map((item, i) => (
                <Card key={i} className="bg-white/80 backdrop-blur-sm border-0 shadow-sm p-6">
                  <ParallaxSection speed={0.1 * (i + 1)}>
                    <div className="text-4xl font-bold font-display text-[#1B4332] mb-1">
                      {item.value}
                    </div>
                    <div className="text-sm text-[#666666] uppercase tracking-wider">
                      {item.label}
                    </div>
                  </ParallaxSection>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
