'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const institutions = [
  { name: "Mazharul Qur'an Academy", type: 'Islamic Academy' },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy' },
  { name: 'Kulliyya Madeenathunnoor Campus', type: 'Higher Islamic Studies' },
  { name: "Thanzeelul Qur'an Hifz College", type: 'Hifz / Memorisation' },
  {
    name: "Khadeejathul Kubra Model Academy for Women",
    type: "Women's Academy",
  },
  { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary' },
  { name: 'Hadiya Diploma Campus', type: 'Diploma Programmes' },
  { name: 'Alima Course with UG', type: 'UG-integrated Islamic Studies' },
  { name: 'Mubashira Course with PG', type: 'PG-integrated Islamic Studies' },
  { name: "Adawiyya Course", type: "Specialized Women's Course" },
];

export default function InstitutionsGrid() {
  return (
    <section className="py-20 bg-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Academic Institutions
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Discover our comprehensive range of educational institutions and
            programmes
          </p>
        </ScrollReveal>

        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          stagger={0.08}
          delay={0.1}
        >
          {institutions.map((inst, i) => (
            <Card
              key={i}
              className="p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer border-0 bg-white"
            >
              <h3 className="text-xl font-semibold font-display text-[#1A1A1A] mb-2 group-hover:text-[#1B4332] transition-colors">
                {inst.name}
              </h3>
              <p className="text-[#666666] mb-4">{inst.type}</p>
              <span className="text-[#1B4332] font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More
                <span className="text-lg">→</span>
              </span>
            </Card>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-10">
            <Button
              size="lg"
              className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 py-6 rounded-full"
            >
              View All Institutions
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
