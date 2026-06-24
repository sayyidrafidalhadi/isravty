import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const LOGO_URL = 'https://res.cloudinary.com/detke30vn/image/upload/v1782287039/IsraArabicWhiteCalligraphy_sox0ku.png';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/events', label: 'Events' },
  { href: '/news', label: 'News' },
  { href: '/achievements', label: 'Achievements' },
];

export default function TopBar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 20);
      setHidden(current > lastScroll && current > 200);
      setLastScroll(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
    >
      <motion.div
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto w-full max-w-7xl mx-auto px-3 md:px-6 mt-3"
      >
        <nav
          className={`relative flex items-center justify-between rounded-2xl px-4 md:px-6 py-2.5 md:py-3 transition-all duration-700 ${
            scrolled
              ? 'glass-nav-scrolled'
              : 'glass-nav'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src={LOGO_URL}
              alt="ISRA"
              className="h-6 md:h-7 w-auto brightness-0 dark:invert"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/donate" className="btn-primary !py-2 !px-5 text-xs">
              Donate
            </Link>
            <Link to="/admissions" className="btn-primary !py-2 !px-5 text-xs">
              Apply Now
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative size-9 rounded-xl flex items-center justify-center hover:bg-[#000000]/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2 rounded-2xl overflow-hidden bg-white/80 dark:bg-black/80 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-lg"
            >
              <div className="p-2 space-y-0.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.href)
                        ? 'text-[#000000] bg-[#000000]/5 dark:text-white dark:bg-white/10'
                        : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-[#000000]/3 dark:text-[#888888] dark:hover:text-white dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="ml-auto size-1.5 rounded-full bg-[#000000] dark:bg-white" />
                    )}
                  </Link>
                ))}
              </div>
              <div className="p-3 pt-1 border-t border-[#000000]/5 dark:border-white/10 flex gap-2">
                <Link to="/donate" className="flex-1 btn-primary !py-2.5 !text-xs text-center">
                  Donate
                </Link>
                <Link to="/admissions" className="flex-1 btn-primary !py-2.5 !text-xs text-center">
                  Apply Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
}
