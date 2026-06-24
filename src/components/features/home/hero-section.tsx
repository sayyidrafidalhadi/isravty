import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import gsap from 'gsap';

const bgImages = [
  '/hero/Hero1.png',
  '/hero/Hero2.png',
  '/hero/Hero3.png',
];

const trustIndicators = [
  { value: '450+', label: 'Students' },
  { value: '10+', label: 'Institutions' },
  { value: '15+', label: 'Years of Legacy' },
  { value: '50K+', label: 'Global Followers' },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }
      );
    }
  }, [currentIndex]);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background images */}
      {bgImages.map((src, i) => (
        <div
          key={src}
          ref={i === currentIndex ? imageRef : undefined}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}

      {/* Overlay layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/50 to-[#0A0A0A]/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/30" />

      {/* Ambient glow */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-br from-[#000000]/20 to-transparent rounded-full blur-[120px]" />

      {/* Content */}
      <div className="premium-container relative z-10 pt-24 md:pt-36 pb-12 md:pb-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/10 backdrop-blur-sm">
              <Sparkles className="size-3" />
              Islamic Service &amp; Research Academy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="heading-xl text-white text-balance mb-6"
          >
            Shaping leaders.
            <br />
            <span className="text-white">
              Transforming lives.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mb-10 text-pretty"
          >
            A multi-institutional educational and charitable organization committed to
            producing intellectually capable, spiritually well-rooted, and socially
            responsible individuals through holistic education and community development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3 mb-16"
          >
            <Link to="/admissions" className="btn-primary">
              Begin Your Journey
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-all"
            >
              <BookOpen className="size-4" />
              Explore Our Mission
            </Link>
          </motion.div>

          {/* Image indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex gap-2 mb-12"
          >
            {bgImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === currentIndex ? 'w-8 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-white/10"
          >
            {trustIndicators.map((item) => (
              <div key={item.label}>
                <div className="text-2xl md:text-3xl font-bold font-display text-white">
                  {item.value}
                </div>
                <div className="text-xs text-white/40 font-medium uppercase tracking-wider mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
