'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/events', label: 'Events' },
  { href: '/news', label: 'News' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/donate', label: 'Donate' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/showcase', label: 'Showcase' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showBg = !isHome || scrolled;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showBg ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span
              className={`text-2xl font-bold font-display transition-colors ${
                showBg ? 'text-[#1B4332]' : 'text-white'
              }`}
            >
              ISRA
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  showBg
                    ? 'text-[#666666] hover:text-[#1B4332]'
                    : 'text-white/80 hover:text-white'
                } ${pathname === link.href ? (showBg ? 'text-[#1B4332]' : 'text-white') : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/donate">
              <Button
                size="sm"
                className="bg-[#C9A84C] hover:bg-[#B89540] text-white rounded-full"
              >
                Donate
              </Button>
            </Link>
          </div>

          <button
            className={`md:hidden transition-colors ${
              showBg ? 'text-[#1A1A1A]' : 'text-white'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-lg transition-colors font-medium ${
                    pathname === link.href
                      ? 'text-[#1B4332] bg-[#FAFAF9]'
                      : 'text-[#666666] hover:text-[#1B4332] hover:bg-[#FAFAF9]'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/donate"
                className="block px-4 py-3 bg-[#1B4332] text-white rounded-lg text-center font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Donate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
