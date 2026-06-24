import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Phone, ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/use-theme';

export default function BottomDock() {
  const { theme, toggle } = useTheme();

  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto mb-4 md:mb-6">
        <div className="glass-panel rounded-full px-2 md:px-3 py-2 flex items-center gap-1.5 shadow-sm">
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-[#666666] hover:text-[#000000] hover:bg-[#000000]/5 dark:text-[#888888] dark:hover:text-white dark:hover:bg-white/10 transition-all"
          >
            {theme === 'dark' ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
          </button>

          <span className="w-px h-4 bg-[#000000]/8 dark:bg-white/20" />

          <a
            href="tel:+919946134424"
            className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-[#666666] hover:text-[#000000] hover:bg-[#000000]/5 dark:text-[#888888] dark:hover:text-white dark:hover:bg-white/10 transition-all"
          >
            <Phone className="size-3.5" />
            <span className="hidden sm:inline">Contact</span>
          </a>

          <span className="w-px h-4 bg-[#000000]/8 dark:bg-white/20" />

          <Link
            to="/donate"
            className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-[#666666] hover:text-[#000000] hover:bg-[#000000]/10 dark:text-[#888888] dark:hover:text-white dark:hover:bg-white/10 transition-all"
          >
            <Heart className="size-3.5" />
            <span className="hidden sm:inline">Support</span>
          </Link>

          <span className="w-px h-4 bg-[#000000]/8 dark:bg-white/20" />

          <Link
            to="/admissions"
            className="flex items-center gap-1.5 px-3 md:px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#000000] to-[#000000] hover:from-[#000000] hover:to-[#000000] dark:from-white dark:to-white dark:text-black dark:hover:from-[#E5E5E5] dark:hover:to-[#E5E5E5] transition-all shadow-sm"
          >
            Apply Now
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
