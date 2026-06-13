'use client';

import { useState } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  BookOpen,
  Clock,
  ClipboardList,
  Upload,
  Users,
  School,
  Calendar,
  HelpCircle,
  Award,
  IndianRupee,
} from 'lucide-react';

const programmes = [
  {
    title: 'Madrasa Programme',
    desc: 'Comprehensive Islamic studies curriculum covering Quran, Hadith, Fiqh, and Arabic language.',
    duration: '4-6 Years',
    intake: '30 Seats',
    icon: BookOpen,
  },
  {
    title: "Women's College Programme",
    desc: 'Higher secondary and degree programmes integrated with Islamic studies for women.',
    duration: '2-3 Years',
    intake: '50 Seats',
    icon: GraduationCap,
  },
  {
    title: 'Hifz Programme',
    desc: 'Quran memorization programme with proper Tajweed and Tafsir.',
    duration: '2-4 Years',
    intake: '20 Seats',
    icon: BookOpen,
  },
  {
    title: 'Evening Islamic Classes',
    desc: 'Part-time Islamic education for working professionals and students.',
    duration: '1-2 Years',
    intake: '40 Seats',
    icon: Users,
  },
];

const steps = [
  { step: 1, title: 'Personal Information', desc: 'Provide your basic personal details and contact information', icon: FileText },
  { step: 2, title: 'Academic Background', desc: 'Share your educational history and qualifications', icon: ClipboardList },
  { step: 3, title: 'Programme Selection', desc: 'Choose between Madrasa or Women\'s College programmes', icon: GraduationCap },
  { step: 4, title: 'Document Upload', desc: 'Upload required certificates, photos, and documents', icon: Upload },
  { step: 5, title: 'Review & Submit', desc: 'Review your application and submit for processing', icon: CheckCircle2 },
];

const requirements = [
  'Recent passport-size photograph',
  'Previous academic certificates & mark sheets',
  'Valid ID proof (Aadhaar / Voter ID / Passport)',
  'Address proof (utility bill / bank statement)',
  'Transfer certificate from last institution',
  'Medical fitness certificate',
];

const faqs = [
  { q: 'What is the minimum age for admission?', a: 'For Madrasa programmes, the minimum age is 10 years. For Women\'s College programmes, candidates must have completed 10th standard.' },
  { q: 'Is there an entrance exam?', a: 'Yes, candidates are required to appear for a basic entrance assessment to evaluate their foundational knowledge.' },
  { q: 'What is the fee structure?', a: 'Fee varies by programme. Scholarships and financial aid are available for deserving candidates based on merit and need.' },
  { q: 'Can I apply for multiple programmes?', a: 'Yes, you can apply for up to two programmes. You will need to indicate your preferences in the application form.' },
  { q: 'What is the admission deadline?', a: 'Applications for the academic year are accepted from April to August. Specific deadlines are announced on our website and social media.' },
];

const dates = [
  { label: 'Applications Open', date: 'April 1, 2026' },
  { label: 'Entrance Exams', date: 'May 15 - June 15, 2026' },
  { label: 'Merit List Published', date: 'July 1, 2026' },
  { label: 'Classes Begin', date: 'August 1, 2026' },
];

export default function Admissions() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#FAFAF9]">
      <section className="relative bg-gradient-to-br from-[#1B4332] via-[#145228] to-[#0F3D22] pt-24 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#C9A84C] rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1 rounded-full mb-4">
                <GraduationCap className="size-3.5" />
                Academic Year 2026-27
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
                Begin Your Journey<br />at ISRA
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Take the first step toward a transformative education that blends Islamic values with modern knowledge.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[#C9A84C] hover:bg-[#B89540] text-white px-10 py-6 text-lg rounded-xl shadow-lg shadow-black/20 gap-2"
                >
                  Start Admission Process
                  <ArrowRight className="size-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl gap-2"
                >
                  <FileText className="size-5" />
                  Download Prospectus
                </Button>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mt-12">
            {dates.map((d, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <Card className="p-4 text-center border-0 bg-white/10 backdrop-blur-sm text-white">
                  <Calendar className="size-4 mx-auto mb-1.5 text-[#C9A84C]" />
                  <p className="text-xs text-white/60 mb-0.5">{d.label}</p>
                  <p className="text-sm font-semibold">{d.date}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 md:-mt-12 relative z-20">
        <ScrollReveal>
          <Card className="p-6 md:p-8 border-0 shadow-lg bg-white mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
              <div className="flex-1">
                <h2 className="text-2xl font-display font-bold text-[#1A1A1A] mb-1">Ready to Apply?</h2>
                <p className="text-[#666666]">Start your admission application in just a few minutes.</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#666666]">
                <div className="flex items-center gap-1.5">
                  <Clock className="size-4 text-[#1B4332]" />
                  Takes ~15 mins
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-1.5">
                  <Award className="size-4 text-[#C9A84C]" />
                  No application fee
                </div>
              </div>
              <Button size="lg" className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 rounded-xl gap-2 shrink-0">
                Start Admission Process
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </Card>
        </ScrollReveal>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <section className="mb-16">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A1A1A] mb-3">
                Choose Your Programme
              </h2>
              <p className="text-lg text-[#666666] max-w-2xl mx-auto">
                Select from our range of programmes designed to nurture knowledge and character.
              </p>
            </div>
          </ScrollReveal>
          <StaggerReveal
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            stagger={0.06}
          >
            {programmes.map((p, i) => {
              const Icon = p.icon;
              return (
                <Card key={i} className="p-6 border-border/60 hover:border-[#1B4332]/20 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <div className="size-12 rounded-xl bg-[#1B4332]/5 flex items-center justify-center mb-4 group-hover:bg-[#1B4332]/10 transition-colors">
                    <Icon className="size-6 text-[#1B4332]" />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-2 group-hover:text-[#1B4332] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#666666] mb-4 leading-relaxed">{p.desc}</p>
                  <div className="flex items-center gap-3 text-xs text-[#666666]">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {p.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="size-3.5" />
                      {p.intake}
                    </span>
                  </div>
                </Card>
              );
            })}
          </StaggerReveal>
        </section>

        <Separator className="mb-16" />

        <section className="mb-16">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A1A1A] mb-3">
                Admission Process
              </h2>
              <p className="text-lg text-[#666666] max-w-2xl mx-auto">
                Complete your application in 5 simple steps.
              </p>
            </div>
          </ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#1B4332]/10" />
              <StaggerReveal stagger={0.1} className="space-y-6">
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <Card key={i} className="relative p-6 border-border/60 hover:shadow-md transition-all duration-300 bg-white ml-12">
                      <div className="absolute -left-12 top-6 w-10 h-10 bg-[#1B4332] text-white rounded-xl flex items-center justify-center font-bold text-sm shadow-md">
                        {s.step}
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="size-10 rounded-lg bg-[#1B4332]/5 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="size-5 text-[#1B4332]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold font-display text-[#1A1A1A] mb-1">{s.title}</h3>
                          <p className="text-sm text-[#666666]">{s.desc}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </StaggerReveal>
            </div>
            <ScrollReveal delay={0.3}>
              <div className="text-center mt-8">
                <Button
                  size="lg"
                  className="bg-[#1B4332] hover:bg-[#145228] text-white px-10 rounded-xl gap-2 shadow-lg"
                >
                  Start Admission Process
                  <ArrowRight className="size-5" />
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Separator className="mb-16" />

        <section className="mb-16">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A1A1A] mb-3">
                Documents Required
              </h2>
              <p className="text-lg text-[#666666] max-w-2xl mx-auto">
                Keep these documents ready before starting your application.
              </p>
            </div>
          </ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <Card className="p-6 md:p-8 border-border/60 bg-white">
              <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-3" stagger={0.05}>
                {requirements.map((req, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#FAFAF9] transition-colors">
                    <CheckCircle2 className="size-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-[#666666]">{req}</span>
                  </div>
                ))}
              </StaggerReveal>
            </Card>
          </div>
        </section>

        <Separator className="mb-16" />

        <section className="mb-16">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A1A1A] mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-[#666666] max-w-2xl mx-auto">
                Find answers to common questions about the admission process.
              </p>
            </div>
          </ScrollReveal>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <Card
                key={i}
                className={`border-border/60 overflow-hidden transition-all duration-300 cursor-pointer ${
                  openFaq === i ? 'shadow-md' : 'hover:shadow-sm'
                }`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="p-5 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <HelpCircle className={`size-5 shrink-0 mt-0.5 transition-colors ${
                      openFaq === i ? 'text-[#1B4332]' : 'text-[#666666]'
                    }`} />
                    <div>
                      <h3 className="text-base font-medium text-[#1A1A1A]">{faq.q}</h3>
                      {openFaq === i && (
                        <p className="text-sm text-[#666666] mt-2 leading-relaxed">{faq.a}</p>
                      )}
                    </div>
                  </div>
                  <ChevronRight className={`size-5 text-[#666666] shrink-0 transition-transform duration-300 ${
                    openFaq === i ? 'rotate-90' : ''
                  }`} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="mb-16" />

        <section>
          <ScrollReveal>
            <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-[#1B4332] to-[#0F3D22] border-0 shadow-xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Join hundreds of students who have chosen ISRA for their educational journey. 
                Your future begins here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[#C9A84C] hover:bg-[#B89540] text-white px-10 py-6 text-lg rounded-xl shadow-lg gap-2"
                >
                  Start Admission Process
                  <ArrowRight className="size-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl"
                >
                  Contact Admissions Office
                </Button>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 text-sm text-white/60">
                <span>📞 +91 99461 34424</span>
                <span>✉️ isravty@gmail.com</span>
              </div>
            </Card>
          </ScrollReveal>
        </section>
      </div>
    </main>
  );
}
