'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const newsItems = [
  {
    date: 'April 28, 2026',
    title: 'Isra Science Festival Brainiacs',
    desc: 'The upcoming ISRA Science Festival, titled Brainiacs, is set to take place on April 28, 29, and 30, 2026, at ISRA Vatanappally.',
    gradient: 'from-[#1B4332] to-[#2d6a4f]',
  },
  {
    date: 'January 10, 2026',
    title: 'Isra Grand Alumni Meet Announced',
    desc: 'ISRA has officially announced its much-anticipated Grand Alumni Meet, scheduled to take place on January 9, 2026, at 2 PM.',
    gradient: 'from-[#C9A84C] to-[#b8942e]',
  },
  {
    date: 'October 26, 2025',
    title: 'ISRA Wins Championship Third Consecutive Year',
    desc: 'ISRA emerged as champions for the third consecutive year at the Mahrajan Academic Fest.',
    gradient: 'from-[#145228] to-[#1B4332]',
  },
  {
    date: 'September 24, 2025',
    title: 'Rendezvous Silver Edition',
    desc: 'ISRA Vatanappally successfully organized the Rendezvous Silver Edition under the theme "Transcending Illusions."',
    gradient: 'from-[#1B4332] to-[#40916c]',
  },
];

export default function NewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = newsItems.length - 1;

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section className="py-20 bg-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A]">
              Latest News
            </h2>
          </ScrollReveal>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              disabled={currentIndex === 0}
              className="rounded-full border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1B4332] hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              disabled={currentIndex === maxIndex}
              className="rounded-full border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1B4332] hover:text-white disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (320 + 24)}px)` }}
          >
            {newsItems.map((item, i) => (
              <Card
                key={i}
                className="w-[320px] shrink-0 border-0 bg-white overflow-hidden group"
              >
                <div
                  className={`h-44 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                >
                  <span className="text-white/30 text-6xl font-display font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#C9A84C] font-semibold mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </div>
                  <h3 className="text-base font-semibold font-display text-[#1A1A1A] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed mb-4 line-clamp-3">
                    {item.desc}
                  </p>
                  <Button
                    variant="link"
                    className="h-auto p-0 text-[#1B4332] font-semibold text-sm hover:text-[#C9A84C] transition-colors"
                  >
                    Read More &rarr;
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
