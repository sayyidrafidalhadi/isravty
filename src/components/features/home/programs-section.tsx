import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import {
  BookOpen,
  GraduationCap,
  Library,
  Heart,
  ScrollText,
  School,
  ArrowRight,
} from 'lucide-react';

const institutions = [
  { name: "Mazharul Qura'n Academy", type: 'Islamic Academy', category: 'Academic', icon: BookOpen },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy', category: 'Academic', icon: GraduationCap },
  { name: 'Kulliyya Madeenathunnoor Campus', type: 'Higher Islamic Studies', category: 'Academic', icon: Library },
  { name: "Thanzeelul Quran Hifz College", type: 'Hifz / Memorisation', category: "Women's", icon: ScrollText },
  { name: "Khadeejathul Kubra Model Academy", type: "Women's Academy", category: "Women's", icon: Heart },
  { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary', category: "Women's", icon: School },
  { name: 'Hadiya Diploma Campus', type: 'Diploma Programmes', category: "Women's", icon: GraduationCap },
  { name: 'Alima Course with UG', type: 'UG-integrated Islamic Studies', category: "Women's", icon: BookOpen },
  { name: 'Mubashira Course with PG', type: 'PG-integrated Islamic Studies', category: "Women's", icon: Library },
  { name: "Adawiyya Course", type: "Specialized Women's Course", category: "Women's", icon: Heart },
];

const categories = ['All', 'Academic', "Women's"];

export default function ProgramsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? institutions
    : institutions.filter((i) => i.category === activeCategory);

  return (
    <section className="premium-section bg-white dark:bg-black">
      <div className="premium-container">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-xl">
                <span className="section-label mb-4">Academic Offerings</span>
                <h2 className="heading-lg text-balance mb-4">
                  Explore our institutions &amp; programmes
                </h2>
                <p className="text-[#666666] leading-relaxed">
                  From foundational Islamic studies to advanced research, our 10+
                  institutions offer diverse educational pathways for every stage of learning.
                </p>
              </div>
              <Link
                to="/programmes"
                className="btn-ghost shrink-0 text-sm !px-5 !py-2.5"
              >
                View All Programmes
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-[#000000] dark:bg-white text-white dark:text-black'
                      : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E5E5E5] dark:hover:bg-[#222222]'
                  }`}
                >
                  {cat === 'All' ? 'All Programmes' : cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <StaggerReveal
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            stagger={0.05}
            key={activeCategory}
          >
            {filtered.map((inst, i) => {
              const Icon = inst.icon;
              return (
                <div
                  key={inst.name}
                  className="group p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]/60 dark:border-[#222222]/60 hover:bg-white dark:hover:bg-[#0A0A0A] hover:border-[#000000]/10 dark:hover:border-white/10 hover:shadow-sm transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="size-9 rounded-xl bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#000000]/10 dark:group-hover:bg-white/10 transition-colors">
                      <Icon className="size-4 text-[#000000]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-0.5">
                        {inst.name}
                      </h3>
                      <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">{inst.type}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
