'use client';

import Link from 'next/link';
import { ScrollReveal } from '@/hooks/use-gsap-animations';

const usefulLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Academics' },
  { href: '/events', label: 'Activities' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/dmca', label: 'DMCA' },
  { href: '/press', label: 'Press' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <ScrollReveal delay={0}>
            <div>
              <h3 className="text-2xl font-bold font-display mb-4">ISRA</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-2">
                Islamic Service &amp; Research Association
              </p>
              <p className="text-gray-400 text-sm font-light">
                Shaping leaders. Transforming lives.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h4 className="text-lg font-semibold font-display mb-4">Useful Links</h4>
              <ul className="space-y-2">
                {usefulLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h4 className="text-lg font-semibold font-display mb-4">Contact Information</h4>
              <div className="text-gray-400 text-sm space-y-3">
                <p>
                  Umarkhadi Nagar, Beach Road,
                  <br />
                  Vatanappally, Thrissur Dist,
                  <br />
                  Kerala, India &mdash; Pin: 680 614
                </p>
                <p>
                  Phone:{' '}
                  <a href="tel:+919946134424" className="hover:text-white transition-colors">
                    +91 99461 34424
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a href="mailto:isravty@gmail.com" className="hover:text-white transition-colors">
                    isravty@gmail.com
                  </a>
                </p>
                <p>
                  Web:{' '}
                  <a href="https://www.isravty.com" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                    www.isravty.com
                  </a>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} isravty.com. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
