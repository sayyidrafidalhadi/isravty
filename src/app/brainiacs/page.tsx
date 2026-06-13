'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const tips = [
  { icon: '📚', title: 'Effective Memorization', desc: 'Use spaced repetition and active recall techniques for better retention.' },
  { icon: '⏰', title: 'Time Management', desc: 'Create a study schedule, prioritize tasks, and take regular breaks.' },
  { icon: '📝', title: 'Note-Taking Methods', desc: 'Try the Cornell method or mind mapping for better organization.' },
  { icon: '🎯', title: 'Exam Preparation', desc: 'Start early, practice past papers, and form study groups.' },
  { icon: '🧠', title: 'Active Learning', desc: 'Engage with material through discussion, teaching others, and application.' },
  { icon: '🌙', title: 'Balance & Wellness', desc: 'Maintain a healthy balance between studies, worship, and rest.' },
];

export default function Brainiacs() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-4">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#C9A84C] mb-3">
              Brainiacs Study Section
            </span>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Study Tips &amp; Resources
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            A dedicated space for study-related content, tips, resources, and academic achievements
          </p>
        </ScrollReveal>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" stagger={0.08}>
          {tips.map((tip, i) => (
            <Card key={i} className="p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-2 group-hover:text-[#1B4332] transition-colors">
                {tip.title}
              </h3>
              <p className="text-sm text-[#666666] leading-relaxed">{tip.desc}</p>
            </Card>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={0.3}>
          <Card className="max-w-3xl mx-auto p-8 bg-[#FAFAF9] border-0">
            <h2 className="text-2xl font-semibold font-display text-[#1A1A1A] mb-6 text-center">Downloadable Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Study Guide PDF', 'Practice Tests', 'Reference Materials', 'Video Tutorials'].map((resource, i) => (
                <Button key={i} variant="outline" className="h-auto py-4 rounded-xl border-[#EAEAEA] hover:border-[#1B4332] hover:text-[#1B4332]">
                  📄 {resource}
                </Button>
              ))}
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </main>
  );
}
