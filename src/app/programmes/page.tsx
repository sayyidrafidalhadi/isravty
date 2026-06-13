'use client';

import { useState, useMemo } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Search,
  GraduationCap,
  Library,
  Heart,
  BookOpen,
  Landmark,
  ScrollText,
  School,
  Users,
  SlidersHorizontal,
  Building2,
} from 'lucide-react';

type Category = 'All' | 'Academic Institutions' | 'Research Centres' | "Women's Projects";

interface Institution {
  name: string;
  type: string;
  category: Category;
  desc: string;
  icon: typeof GraduationCap;
}

const iconMap: Record<string, typeof GraduationCap> = {
  'Mazharul': BookOpen,
  'Gazzali': GraduationCap,
  'Madeenathunnoor': Library,
  'Hifz': ScrollText,
  'Khadeejathul': Heart,
  'Hadiya': School,
};

const institutions: Institution[] = [
  { name: "Mazharul Qur'an Academy", type: '(Boys) Islamic Academy', category: 'Academic Institutions', desc: 'Advanced Islamic studies program focusing on Quranic sciences and jurisprudence.', icon: BookOpen },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy', category: 'Academic Institutions', desc: 'Model academy program for comprehensive Islamic and secular education.', icon: GraduationCap },
  { name: 'Jamia Madeenathunnoor Campus', type: 'Higher Islamic Studies', category: 'Research Centres', desc: 'Advanced campus for higher Islamic studies and research.', icon: Library },
  { name: "Thanzeelul Qur'an Hifz College", type: '(Womens) Hifz / Memorisation', category: "Women's Projects", desc: 'Hifz program for Quran memorization and recitation.', icon: ScrollText },
  { name: "Khadeejathul Kubra Model Academy for Women", type: "Women's Academy", category: "Women's Projects", desc: "Specialized academy for women's Islamic education.", icon: Heart },
  { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary', category: "Women's Projects", desc: 'Higher secondary education with Islamic studies integration.', icon: School },
];

const categories: { value: Category; label: string; icon: typeof Users }[] = [
  { value: 'All', label: 'All Institutions', icon: Building2 },
  { value: 'Academic Institutions', label: 'Academic', icon: GraduationCap },
  { value: 'Research Centres', label: 'Research', icon: Library },
  { value: "Women's Projects", label: "Women's", icon: Heart },
];

const statCards = [
  { label: 'Total Institutions', value: institutions.length, icon: Building2, color: 'bg-[#1B4332]' },
  { label: 'Academic Programmes', value: institutions.filter((i) => i.category === 'Academic Institutions').length, icon: GraduationCap, color: 'bg-[#C9A84C]' },
  { label: 'Research Centres', value: institutions.filter((i) => i.category === 'Research Centres').length, icon: Library, color: 'bg-[#145228]' },
  { label: "Women's Initiatives", value: institutions.filter((i) => i.category === "Women's Projects").length, icon: Heart, color: 'bg-[#B89540]' },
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
    <main className="min-h-screen bg-[#FAFAF9]">
      <div className="bg-gradient-to-b from-white to-[#F5F2EB] border-b border-border">
        <div className="container mx-auto px-4 pt-24 pb-10">
          <ScrollReveal>
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1 rounded-full mb-3">
                <Building2 className="size-3.5" />
                ISRA Education Platform
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-3">
                Programmes &amp; Institutions
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore the full range of programmes and institutions under the ISRA umbrella
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {statCards.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <Card className="p-4 text-center border-0 shadow-sm bg-white/80 backdrop-blur-sm">
                  <div className={`inline-flex items-center justify-center size-9 rounded-xl ${stat.color} text-white mb-2 mx-auto`}>
                    <stat.icon className="size-4" />
                  </div>
                  <p className="text-2xl font-bold text-[#1A1A1A]">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <ScrollReveal>
          <div className="bg-white rounded-xl border border-border shadow-sm p-4 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search institutions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-sm"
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-[#1B4332] text-white shadow-sm'
                          : 'text-muted-foreground hover:text-[#1A1A1A] hover:bg-muted'
                      }`}
                    >
                      <cat.icon className="size-3.5" />
                      {cat.label}
                      <span className={`text-xs ml-0.5 ${isActive ? 'text-white/70' : 'text-muted-foreground'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            {filtered.length === 0
              ? 'No institutions found'
              : `Showing ${filtered.length} of ${institutions.length} institutions`}
          </p>
          <Button variant="ghost" size="sm" className="text-xs gap-1.5 text-muted-foreground">
            <SlidersHorizontal className="size-3.5" />
            Sort
          </Button>
        </div>

        {filtered.length > 0 ? (
          <StaggerReveal
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            stagger={0.06}
          >
            {filtered.map((inst, i) => {
              const Icon = inst.icon;
              return (
                <Card
                  key={i}
                  className="group border-border/60 hover:border-[#1B4332]/20 hover:shadow-lg hover:shadow-[#1B4332]/5 transition-all duration-300 bg-white overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="shrink-0 size-11 rounded-xl bg-[#1B4332]/5 flex items-center justify-center group-hover:bg-[#1B4332]/10 transition-colors">
                        <Icon className="size-5 text-[#1B4332]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-[#1A1A1A] group-hover:text-[#1B4332] transition-colors truncate">
                          {inst.name}
                        </h3>
                        <Badge variant="secondary" className="mt-1 text-[11px]">
                          {inst.type}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-5">
                      {inst.desc}
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 h-8 text-xs rounded-lg bg-[#1B4332] hover:bg-[#145228] text-white">
                        View Details
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 h-8 text-xs rounded-lg border-[#1B4332]/20 text-[#1B4332] hover:bg-[#1B4332] hover:text-white">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </StaggerReveal>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-muted mb-4">
              <Search className="size-7 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">No results found</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 rounded-lg"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
            >
              Clear filters
            </Button>
          </div>
        )}

        <ScrollReveal delay={0.3}>
          <Separator className="my-12" />
          <div className="text-center pb-8">
            <p className="text-sm text-muted-foreground mb-4">
              Want to join one of our programmes?
            </p>
            <Button size="lg" className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 rounded-lg h-11 shadow-sm">
              Apply Now
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
