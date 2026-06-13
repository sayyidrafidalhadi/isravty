'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const achievements = [
  { title: 'National Quran Recitation Championship', student: 'Ahmed Hassan', year: 2024, desc: 'First place in national Quran recitation competition' },
  { title: 'Academic Excellence Award', student: 'Fatima Ali', year: 2024, desc: 'Outstanding academic performance across all subjects' },
  { title: 'Community Service Award', student: 'Mohammed Khan', year: 2023, desc: 'Recognized for exceptional community service initiatives' },
  { title: 'Islamic Essay Competition Winner', student: 'Aisha Rahman', year: 2024, desc: 'First prize in national-level Islamic essay writing' },
  { title: 'Leadership Excellence Award', student: 'Omar Hassan', year: 2023, desc: 'Demonstrated outstanding leadership in student activities' },
  { title: 'Quran Memorization Achievement', student: 'Zainab Ali', year: 2024, desc: 'Completed full Quran memorization with distinction' },
];

export default function Achievements() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Student Achievements &amp; Alumni
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Celebrating the accomplishments of our students and the success of our alumni
          </p>
        </ScrollReveal>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" stagger={0.08}>
          {achievements.map((a, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-[#1B4332] rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">{a.student.charAt(0)}</span>
              </div>
              <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-2 group-hover:text-[#1B4332] transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-[#666666] font-medium mb-2">{a.student} &middot; {a.year}</p>
              <p className="text-sm text-[#666666]">{a.desc}</p>
            </Card>
          ))}
        </StaggerReveal>

        <Separator className="my-12" />

        <ScrollReveal>
          <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-8 text-center">
            Alumni Spotlight
          </h2>
        </ScrollReveal>

        <Card className="max-w-3xl mx-auto p-8 bg-[#FAFAF9] border-0">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-[#1B4332] rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-3xl font-bold">SK</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display text-[#1A1A1A]">Dr. Sarah Khan</h3>
              <p className="text-sm text-[#666666] mb-1">Class of 2018 &middot; Professor of Islamic Studies</p>
              <blockquote className="text-[#666666] italic border-l-4 border-[#C9A84C] pl-4 mt-3">
                &ldquo;ISRA gave me the foundation to pursue my passion for Islamic scholarship. Today, I give back by teaching the next generation of leaders.&rdquo;
              </blockquote>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
