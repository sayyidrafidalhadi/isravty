'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { Button } from '@/components/ui/button';

const bgImages = [
  '/hero/Hero1.png',
  '/hero/Hero2.png',
  '/hero/Hero3.png',
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bgImages.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 }
      )
        .fromTo(
          textRef.current ? Array.from(textRef.current.children) : [],
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 },
          '-=0.4'
        )
        .fromTo(
          ctaRef.current ? Array.from(ctaRef.current.children) : [],
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.15 },
          '-=0.3'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[600px] max-h-[900px] flex items-center justify-center overflow-hidden"
    >
      {bgImages.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === currentIndex ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={`ISRA background ${i + 1}`}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
            style={{ filter: 'blur(4px)' }}
          />
        </div>
      ))}

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"
      />

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div ref={textRef} className="mb-8">
          <p className="font-display text-lg md:text-xl tracking-widest uppercase mb-4">
            Islamic Service & Research Association
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
            Welcome to ISRA
          </h1>
          <p className="text-xl md:text-3xl font-light max-w-3xl mx-auto">
            Shaping leaders. Transforming lives.
          </p>
        </div>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/admissions">
            <Button
              size="lg"
              className="bg-[#C9A84C] hover:bg-[#B89540] text-white px-10 py-6 text-lg rounded-full cursor-pointer"
            >
              Join at ISRA
            </Button>
          </Link>
          <Link href="/about">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#1B4332] px-10 py-6 text-lg rounded-full cursor-pointer"
            >
              Know More About Us
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {bgImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === currentIndex ? 'bg-white w-6' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
