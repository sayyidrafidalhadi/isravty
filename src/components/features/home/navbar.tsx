'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/programmes', label: 'Programmes' },
    { href: '/events', label: 'Events' },
    { href: '/news', label: 'News' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/donate', label: 'Donate' },
    { href: '/achievements', label: 'Achievements' },
    { href: '/subscribe', label: 'Subscribe' },
  ];

  return (
    <nav className="bg-white border-b border-[#EAEAEA] sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#1B4332] font-display">ISRA</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#666666] hover:text-[#1B4332] transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="bg-[#1B4332] hover:bg-[#145228] text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200"
            >
              Donate
            </Link>
          </div>

          <button
            className="md:hidden text-[#1A1A1A]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-[#666666] hover:text-[#1B4332] hover:bg-[#FAFAF9] rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="block px-4 py-2 bg-[#1B4332] text-white rounded-lg text-center font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Donate
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
