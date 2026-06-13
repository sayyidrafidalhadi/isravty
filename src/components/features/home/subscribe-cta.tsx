'use client';

import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SubscribeCTA() {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-r from-[#1B4332] to-[#145228]">
      <div className="absolute inset-0 islamic-pattern opacity-10" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Wish to know more about admissions and updates?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-lg text-white/80 mb-8">
              Subscribe now to receive the latest information about admissions,
              events, and updates from ISRA.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 rounded-full px-6"
              />
              <Button
                size="lg"
                className="bg-[#C9A84C] hover:bg-[#B89540] text-white h-12 px-8 rounded-full"
              >
                Subscribe
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
