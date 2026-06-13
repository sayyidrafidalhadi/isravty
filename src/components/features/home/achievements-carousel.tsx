'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ExternalLink, Award } from 'lucide-react';

const achievements = [
  { url: '#', label: 'Achievement 1', color: 'from-blue-400 to-purple-500' },
  { url: '#', label: 'Achievement 2', color: 'from-green-400 to-teal-500' },
  { url: '#', label: 'Achievement 3', color: 'from-orange-400 to-red-500' },
  { url: '#', label: 'Achievement 4', color: 'from-pink-400 to-rose-500' },
  { url: '#', label: 'Achievement 5', color: 'from-cyan-400 to-blue-500' },
  { url: '#', label: 'Achievement 6', color: 'from-yellow-400 to-amber-500' },
  { url: '#', label: 'Achievement 7', color: 'from-indigo-400 to-violet-500' },
  { url: '#', label: 'Achievement 8', color: 'from-emerald-400 to-green-500' },
  { url: '#', label: 'Achievement 9', color: 'from-fuchsia-400 to-pink-500' },
  { url: '#', label: 'Achievement 10', color: 'from-sky-400 to-indigo-500' },
];

export default function AchievementsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex((prev) => {
      const total = achievements.length;
      const next = index < 0 ? total - 1 : index >= total ? 0 : index;
      return next;
    });
  }, []);

  const startAutoAdvance = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      goTo(activeIndex + 1);
    }, 3000);
  }, [goTo, activeIndex]);

  const stopAutoAdvance = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoAdvance();
    return () => stopAutoAdvance();
  }, [activeIndex, startAutoAdvance, stopAutoAdvance]);

  const handleDragStart = (clientX: number) => {
    stopAutoAdvance();
    setIsDragging(true);
    setStartPos(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    setDragOffset(clientX - startPos);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragOffset) > 50) {
      goTo(dragOffset > 0 ? activeIndex - 1 : activeIndex + 1);
    }
    setDragOffset(0);
    startAutoAdvance();
  };

  return (
    <section className="py-20 overflow-hidden bg-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-xs tracking-widest uppercase bg-[#C9A84C]/10 text-[#C9A84C] border-[#C9A84C]/20">
              <Award className="size-3.5 mr-1" />
              Achievements
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4">
              Recent Milestones
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Celebrating our journey of excellence and impact through the years.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-5xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:bg-white hidden md:flex"
            onClick={() => { stopAutoAdvance(); goTo(activeIndex - 1); }}
          >
            <ChevronLeft className="size-5 text-[#1B4332]" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:bg-white hidden md:flex"
            onClick={() => { stopAutoAdvance(); goTo(activeIndex + 1); }}
          >
            <ChevronRight className="size-5 text-[#1B4332]" />
          </Button>

          <div
            ref={containerRef}
            className="relative h-[400px] md:h-[450px] cursor-grab active:cursor-grabbing select-none"
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseMove={(e) => handleDragMove(e.clientX)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {achievements.map((item, i) => {
                const diff = i - activeIndex;
                const offset = diff * 320 + (dragOffset > 0 ? Math.min(dragOffset, 320) : Math.max(dragOffset, -320));
                const absoluteDiff = Math.abs(diff) + (isDragging ? Math.abs(dragOffset) / 320 : 0);
                const scale = Math.max(0.6, 1 - absoluteDiff * 0.15);
                const opacity = Math.max(0.2, 1 - absoluteDiff * 0.25);
                const zIndex = 10 - absoluteDiff;
                const isActive = i === activeIndex && !isDragging;

                return (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute transition-all duration-500 ease-out"
                    style={{
                      transform: `translateX(${offset}px) scale(${isActive ? 1 : scale})`,
                      opacity: isActive ? 1 : opacity,
                      zIndex: Math.round(zIndex),
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                    onClick={(e) => { if (!isActive) e.preventDefault(); }}
                  >
                    <div
                      className={`w-[280px] md:w-[320px] h-[360px] md:h-[400px] rounded-2xl bg-gradient-to-br ${item.color} relative overflow-hidden shadow-xl transition-shadow duration-300 ${isActive ? 'shadow-2xl ring-2 ring-white/30' : ''}`}
                    >
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
                        <Award className="size-12 mb-4 opacity-80" />
                        <h3 className="text-2xl font-bold font-display text-center mb-2">{item.label}</h3>
                        <p className="text-sm text-white/70 text-center">View on Instagram</p>
                      </div>
                      {isActive && (
                        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 text-xs text-white/60">
                          <ExternalLink className="size-3" />
                          Instagram
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                        <div className="h-full bg-white/60 rounded-full animate-pulse" style={{ width: '60%' }} />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {achievements.map((_, i) => (
              <button
                key={i}
                className={`size-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-8 bg-[#1B4332]'
                    : 'bg-[#1B4332]/30 hover:bg-[#1B4332]/50'
                }`}
                onClick={() => { stopAutoAdvance(); goTo(i); }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
