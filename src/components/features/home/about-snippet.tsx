'use client';

import { ScrollReveal } from '@/hooks/use-gsap-animations';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AboutSnippet() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-8 text-center">
              About ISRA
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-lg text-[#666666] mb-6 leading-relaxed">
              Founded in 2009 and nestled in the picturesque environment of
              Vatanappally, Thrissur, ISRA is a sought-after destination for
              all-round educational and social activities. With multidisciplinary
              courses that combine secular and spiritual education, ISRA brings
              up a generation of well-trained scholars — especially women —
              ready to take on the challenges of the modern world.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#666666] mb-8 leading-relaxed">
              Two decades of educational legacy. Result-oriented vision and
              well-directed leadership have garnered the attention and trust of
              people from all walks of life.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="text-center">
              <Link href="/about">
                <Button
                  size="lg"
                  className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 py-6 rounded-full"
                >
                  Know More About Us
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
