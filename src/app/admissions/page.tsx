'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const steps = [
  { step: 1, title: 'Personal Information', desc: 'Provide your basic personal details and contact information' },
  { step: 2, title: 'Academic Background', desc: 'Share your educational history and qualifications' },
  { step: 3, title: 'Programme Selection', desc: 'Choose between Madrasaa or Women\'s College programmes' },
  { step: 4, title: 'Document Upload', desc: 'Upload required certificates, photos, and documents' },
  { step: 5, title: 'Review & Submit', desc: 'Review your application and submit for processing' },
];

export default function Admissions() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            ISRA Admission Portal
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Begin your educational journey with ISRA. Submit your application in 5 easy steps.
          </p>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6 bg-[#FAFAF9] border-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold font-display text-[#1A1A1A]">Application Progress</h3>
              <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-[#666666]">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Application not yet submitted
              </div>
              <div className="flex items-center gap-3 text-sm text-[#666666]">
                <span className="w-2 h-2 bg-gray-300 rounded-full" />
                Next step: Complete the form below
              </div>
            </div>
          </Card>
        </div>

        <StaggerReveal className="max-w-3xl mx-auto space-y-4" stagger={0.1}>
          {steps.map((s, i) => (
            <Card key={i} className="p-6 hover:shadow-md transition-all duration-300 flex items-start gap-4 border-0 bg-white">
              <div className="w-10 h-10 bg-[#1B4332] text-white rounded-full flex items-center justify-center font-bold shrink-0">
                {s.step}
              </div>
              <div>
                <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-1">{s.title}</h3>
                <p className="text-sm text-[#666666]">{s.desc}</p>
              </div>
            </Card>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-10">
            <Button size="lg" className="bg-[#1B4332] hover:bg-[#145228] text-white px-10 rounded-full">
              Start Your Application
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
