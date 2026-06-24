import { useState, useMemo } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import {
  Search,
  GraduationCap,
  Library,
  Heart,
  BookOpen,
  ScrollText,
  Building2,
  Users,
  School,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

type Category = 'All' | 'Academic Institutions' | "Women's Projects";

interface Institution {
  name: string;
  type: string;
  category: Category;
  desc: string;
  icon: typeof GraduationCap;
}

const institutions: Institution[] = [
  { name: "Mazharul Qura'n Academy", type: '(Boys) Islamic Academy', category: 'Academic Institutions', desc: 'Advanced Islamic studies program focusing on Quranic sciences and jurisprudence.', icon: BookOpen },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy', category: 'Academic Institutions', desc: 'Model academy program for comprehensive Islamic and secular education.', icon: GraduationCap },
  { name: 'Kulliyya Madeenathunnoor Campus', type: 'Higher Islamic Studies', category: 'Academic Institutions', desc: 'Advanced campus for higher Islamic studies and research.', icon: Library },
  { name: "Thanzeelul Quran Hifz College", type: "(Women's) Hifz / Memorisation", category: "Women's Projects", desc: 'Hifz program for Quran memorization and recitation.', icon: ScrollText },
  { name: "Khadeejathul Kubra Model Academy for Women", type: "Women's Academy", category: "Women's Projects", desc: "Specialized academy for women's Islamic education.", icon: Heart },
  { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary', category: "Women's Projects", desc: 'Higher secondary education with Islamic studies integration.', icon: School },
  { name: 'Hadiya Diploma Campus', type: 'Diploma Programmes', category: "Women's Projects", desc: 'Diploma programmes for women with integrated Islamic studies.', icon: GraduationCap },
  { name: 'Alima Course with UG', type: 'UG-integrated Islamic Studies', category: "Women's Projects", desc: 'Undergraduate degree integrated with the Alima Islamic studies programme.', icon: BookOpen },
  { name: 'Mubashira Course with PG', type: 'PG-integrated Islamic Studies', category: "Women's Projects", desc: 'Postgraduate degree integrated with the Mubashira Islamic studies programme.', icon: Library },
  { name: "Adawiyya Course", type: "Specialized Women's Course", category: "Women's Projects", desc: 'A specialized course uniquely designed for advanced Islamic scholarship among women.', icon: Heart },
];

const categories: { value: Category; label: string }[] = [
  { value: 'All', label: 'All Programmes' },
  { value: 'Academic Institutions', label: 'Academic' },
  { value: "Women's Projects", label: "Women's" },
];

export default function Programmes() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let result = activeCategory === 'All'
      ? institutions
      : institutions.filter((inst) => inst.category === activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (inst) =>
          inst.name.toLowerCase().includes(q) ||
          inst.type.toLowerCase().includes(q) ||
          inst.desc.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <section className="premium-section pb-0">
        <div className="premium-container pt-28 md:pt-36">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-8">
                <span className="section-label mb-4">
                  <Building2 className="size-3.5" />
                  Academic Offerings
                </span>
                <h1 className="heading-xl text-balance mb-4">
                  Programmes &amp;{' '}
                  <span className="gradient-text">Institutions</span>
                </h1>
                <p className="text-lg text-[#666666] leading-relaxed max-w-2xl mx-auto">
                  Explore the full range of programmes and institutions under the ISRA umbrella
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-12">
                {[
                  { value: institutions.length, label: 'Total Institutions' },
                  { value: institutions.filter((i) => i.category !== "Women's Projects").length, label: 'Academic & Research' },
                  { value: institutions.filter((i) => i.category === "Women's Projects").length, label: "Women's Initiatives" },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60">
                    <div className="text-2xl font-bold font-display text-[#000000]">{stat.value}</div>
                    <div className="text-xs text-[#8A8A8A] dark:text-[#777777] mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="premium-section pt-0">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto">
            {/* Search + Filters */}
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8 p-4 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#8A8A8A] dark:text-[#777777]" />
                  <Input
                    placeholder="Search institutions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-9 text-sm bg-white dark:bg-black rounded-xl"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => {
                    const count = cat.value === 'All'
                      ? institutions.length
                      : institutions.filter((i) => i.category === cat.value).length;
                    const isActive = activeCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => setActiveCategory(cat.value)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-[#000000] text-white dark:bg-white dark:text-black'
                            : 'bg-white dark:bg-black text-[#666666] hover:bg-[#E5E5E5] dark:hover:bg-[#222222]'
                        }`}
                      >
                        {cat.label}
                        <span className={`ml-1.5 text-xs ${isActive ? 'text-white/60' : 'text-[#8A8A8A] dark:text-[#777777]'}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[#8A8A8A] dark:text-[#777777]">
                {filtered.length === 0
                  ? 'No institutions found'
                  : `Showing ${filtered.length} of ${institutions.length} programmes`}
              </p>
            </div>

            {filtered.length > 0 ? (
              <StaggerReveal
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                stagger={0.06}
                key={activeCategory + searchQuery}
              >
                {filtered.map((inst, i) => {
                  const Icon = inst.icon;
                  return (
                    <motion.div
                      key={inst.name}
                      className="group p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60 hover:bg-white dark:hover:bg-black hover:border-[#000000]/10 dark:hover:border-white/10 hover:shadow-sm transition-all duration-500"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex items-start gap-4 mb-3">
                        <div className="size-10 rounded-xl bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#000000]/10 dark:group-hover:bg-white/10 transition-colors">
                          <Icon className="size-5 text-[#000000]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] group-hover:text-[#000000] transition-colors truncate">
                            {inst.name}
                          </h3>
                          <p className="text-xs text-[#8A8A8A] dark:text-[#777777] mt-0.5">{inst.type}</p>
                        </div>
                      </div>
                      <p className="text-xs text-[#8A8A8A] dark:text-[#777777] leading-relaxed line-clamp-2 mb-4">
                        {inst.desc}
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 py-2 rounded-xl text-xs font-medium bg-[#000000] text-white dark:bg-white dark:text-black hover:bg-[#000000] dark:hover:bg-white transition-colors">
                          View Details
                        </button>
                        <button className="flex-1 py-2 rounded-xl text-xs font-medium border border-[#E5E5E5] dark:border-[#222222] text-[#666666] hover:border-[#000000]/20 dark:hover:border-white/20 hover:text-[#000000] dark:hover:text-white transition-colors">
                          Apply Now
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </StaggerReveal>
            ) : (
              <div className="text-center py-20">
                <Search className="size-8 text-[#8A8A8A] dark:text-[#777777] mx-auto mb-4" />
                <h3 className="text-base font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-1">No results found</h3>
                <p className="text-sm text-[#8A8A8A] dark:text-[#777777] max-w-xs mx-auto">
                  Try adjusting your search or filter to find what you are looking for.
                </p>
                <button
                  className="btn-ghost text-xs mt-4"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}

            <ScrollReveal delay={0.3}>
              <div className="text-center mt-16 pt-12 border-t border-[#E5E5E5]">
                <p className="text-sm text-[#8A8A8A] dark:text-[#777777] mb-4">
                  Want to join one of our programmes?
                </p>
                <Link to="/admissions" className="btn-primary text-sm">
                  Start Your Application
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
