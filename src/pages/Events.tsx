import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { CalendarX2 } from 'lucide-react';

export default function Events() {
  return (
    <main className="min-h-screen pt-24 pb-16 bg-[#FAFAF9] dark:bg-black">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#000000] bg-[#000000]/10 dark:bg-white/10 px-3 py-1 rounded-full mb-3">
              <CalendarX2 className="size-3.5" />
              ISRA Events
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] dark:text-[#E0E0E0] mb-3">
              Events &amp; Updates
            </h1>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Stay connected with live and upcoming events
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-md mx-auto mt-16 text-center">
            <div className="inline-flex items-center justify-center size-20 rounded-2xl bg-[#000000]/5 dark:bg-white/10 mb-6">
              <CalendarX2 className="size-9 text-[#000000]/40 dark:text-white/40" />
            </div>
            <h2 className="text-2xl font-display font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-2">
              No Ongoing Events
            </h2>
            <p className="text-[#666666] leading-relaxed">
              There are no events scheduled at the moment. Please check back later for upcoming programmes, workshops, and community gatherings.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
