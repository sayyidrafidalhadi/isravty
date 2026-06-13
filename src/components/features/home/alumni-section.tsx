'use client';

import { useRef, useState, useEffect } from 'react';
import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';

const leftLogos = Array.from({ length: 8 }, (_, i) => i);

const movingLogos = Array.from({ length: 12 }, (_, i) => i);
const ROWS_PER_VIEW = 3;
const ITEM_HEIGHT = 80;
const GAP = 16;

const gradients = [
  'from-[#1B4332] to-[#2d6a4f]',
  'from-[#C9A84C] to-[#d4b96a]',
  'from-[#145228] to-[#1B4332]',
  'from-[#b8942e] to-[#C9A84C]',
  'from-[#1B4332] to-[#40916c]',
  'from-[#C9A84C] to-[#e8d48b]',
  'from-[#0d3b1e] to-[#1B4332]',
  'from-[#a68a2e] to-[#C9A84C]',
  'from-[#1B4332] to-[#52b788]',
  'from-[#C9A84C] to-[#f0e6b5]',
  'from-[#081c0f] to-[#1B4332]',
  'from-[#8a6f1e] to-[#C9A84C]',
];

export default function AlumniSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentRow, setCurrentRow] = useState(0);
  const totalRows = Math.ceil(movingLogos.length / ROWS_PER_VIEW);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRow((prev) => (prev + 1) % totalRows);
    }, 2000);
    return () => clearInterval(interval);
  }, [totalRows]);

  return (
    <section className="py-20 bg-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Alumni Destinations
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-12 text-center max-w-2xl mx-auto">
            Our graduates are making an impact across the globe
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Static grid */}
          <Card className="p-6 border-0 bg-white">
            <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-4">
              Our Alumni Network
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {leftLogos.map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center`}
                >
                  <span className="text-white/60 text-xs font-bold">
                    {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Auto-scrolling side */}
          <Card className="p-6 border-0 bg-white overflow-hidden">
            <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-4">
              Global Footprint
            </h3>
            <div
              className="relative overflow-hidden"
              style={{ height: ROWS_PER_VIEW * ITEM_HEIGHT + (ROWS_PER_VIEW - 1) * GAP }}
            >
              <div
                ref={trackRef}
                className="flex flex-col gap-4 transition-transform duration-700 ease-in-out"
                style={{ transform: `translateY(-${currentRow * (ITEM_HEIGHT + GAP)}px)` }}
              >
                {Array.from({ length: totalRows }, (_, rowIdx) => (
                  <div key={rowIdx} className="flex gap-3" style={{ height: ITEM_HEIGHT }}>
                    {Array.from({ length: ROWS_PER_VIEW }, (_, colIdx) => {
                      const logoIdx = rowIdx * ROWS_PER_VIEW + colIdx;
                      if (logoIdx >= movingLogos.length) return null;
                      return (
                        <div
                          key={logoIdx}
                          className={`flex-1 rounded-xl bg-gradient-to-br ${gradients[logoIdx]} flex items-center justify-center`}
                        >
                          <span className="text-white/60 text-xs font-bold">
                            {logoIdx + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
