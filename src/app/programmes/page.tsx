'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const institutions = [
  { name: "Mazharul Qur'an Academy", type: 'Islamic Academy', desc: 'Advanced Islamic studies program focusing on Quranic sciences and jurisprudence.' },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy', desc: 'Model academy program for comprehensive Islamic and secular education.' },
  { name: 'Kulliyya Madeenathunnoor Campus', type: 'Higher Islamic Studies', desc: 'Advanced campus for higher Islamic studies and research.' },
  { name: "Thanzeelul Qur'an Hifz College", type: 'Hifz / Memorisation', desc: 'Hifz program for Quran memorization and recitation.' },
  { name: "Khadeejathul Kubra Model Academy for Women", type: "Women's Academy", desc: "Specialized academy for women's Islamic education." },
  { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary', desc: 'Higher secondary education with Islamic studies integration.' },
];

export default function Programmes() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            ISRA Programmes &amp; Institutions
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Explore the full range of programmes and institutions under the ISRA umbrella
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {['All', 'Academic Institutions', 'Research Centres', "Women's Projects"].map((cat) => (
            <Button key={cat} variant={cat === 'All' ? 'default' : 'outline'} className="rounded-full" size="sm">
              {cat}
            </Button>
          ))}
        </div>

        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          stagger={0.08}
        >
          {institutions.map((inst, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold font-display text-[#1A1A1A] group-hover:text-[#1B4332] transition-colors">
                  {inst.name}
                </h3>
                <Badge variant="secondary">{inst.type}</Badge>
              </div>
              <p className="text-[#666666] mb-4 line-clamp-3">{inst.desc}</p>
              <div className="flex gap-3">
                <Button size="sm" className="flex-1 rounded-full">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="flex-1 rounded-full">
                  Apply Now
                </Button>
              </div>
            </Card>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <Button size="lg" className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 rounded-full">
              Apply Now
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
