import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'About ISRA', href: '/about' },
      { label: 'Programmes', href: '/programmes' },
      { label: 'Admissions', href: '/admissions' },
      { label: 'Events', href: '/events' },
      { label: 'News', href: '/news' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Achievements', href: '/achievements' },
      { label: 'Showcase', href: '/showcase' },
      { label: 'Brainiacs', href: '/brainiacs' },
      { label: 'Subscribe', href: '/subscribe' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Donate', href: '/donate' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];

const contactDetails = [
  { icon: MapPin, label: 'Umarkhadi Nagar, Beach Road, Vatanappally, Thrissur District, Kerala, India – 680614' },
  { icon: Phone, label: '+91 9645 222 427' },
  { icon: Phone, label: '+91 487 2600193' },
  { icon: Phone, label: '+91 9946 134 424' },
  { icon: Mail, label: 'isravty@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] dark:bg-[#000000] overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#000000]/5 dark:bg-white/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#000000]/3 dark:bg-white/[0.02] rounded-full blur-[80px]" />

      <div className="premium-container relative z-10 pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <span className="text-xl font-bold font-display text-white tracking-tight">ISRA</span>
            </div>
            <p className="text-[#666666] text-sm leading-relaxed max-w-sm">
              Islamic Service and Research Academy — a multi-institutional educational and
              charitable organization dedicated to shaping leaders and transforming lives
              through holistic education, social welfare, and community development.
            </p>
            <p className="text-[#444444] text-xs mt-4">Reg. No: R-524/09</p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white text-xs font-semibold uppercase tracking-[0.12em] mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-[#666666] hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + Copyright row */}
        <div className="border-t border-white/5 pt-8 flex flex-col lg:flex-row gap-8 lg:gap-0 lg:items-end justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            {contactDetails.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-start gap-2.5">
                  <Icon className="size-3.5 text-[#444444] mt-0.5 shrink-0" />
                  <span className="text-[#666666] text-xs leading-relaxed">{item.label}</span>
                </div>
              );
            })}
          </div>
          <p className="text-[#444444] text-xs shrink-0">
            &copy; {new Date().getFullYear()} ISRA Educational and Charitable Society.
          </p>
        </div>
      </div>
    </footer>
  );
}
