import { Link } from 'react-router-dom';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { ArrowRight, ClipboardCheck, FileText, Users, Calendar, GraduationCap } from 'lucide-react';

const steps = [
  { icon: ClipboardCheck, title: 'Submit Inquiry', desc: 'Reach out through our enquiry form, phone, or email to express your interest.' },
  { icon: FileText, title: 'Application', desc: 'Complete the application form with your academic records and personal details.' },
  { icon: Users, title: 'Interview', desc: 'Attend a personal interview to discuss your academic goals and aspirations.' },
  { icon: Calendar, title: 'Confirmation', desc: 'Receive your admission letter confirming your place and programme details.' },
  { icon: GraduationCap, title: 'Enrolment', desc: 'Complete the enrolment process and begin your educational journey with ISRA.' },
];

const requirements = [
  'Completed application form',
  'Academic transcripts and certificates',
  'Valid identification document',
  'Passport-sized photographs (2)',
  'Recommendation letter (if applicable)',
];

export default function AdmissionsSection() {
  return (
    <section className="premium-section bg-[#FAFAFA]">
      <div className="premium-container">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="max-w-xl mb-16">
              <span className="section-label section-label-gold mb-4">Admissions</span>
              <h2 className="heading-lg text-balance mb-4">
                Begin your journey with ISRA
              </h2>
              <p className="text-[#666666] leading-relaxed">
                We welcome students who are eager to pursue excellence in both
                contemporary and Islamic education. Our admission process is
                designed to be straightforward and supportive.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Process */}
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-6 uppercase tracking-wider">
                Admission Process
              </h3>
              <div className="space-y-0">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <ScrollReveal key={i} delay={i * 0.06}>
                      <div className="flex gap-5 group">
                        <div className="flex flex-col items-center">
                          <div className="size-9 rounded-full bg-[#000000]/5 dark:bg-white/10 flex items-center justify-center group-hover:bg-[#000000]/10 dark:group-hover:bg-white/10 transition-colors">
                            <Icon className="size-4 text-[#000000]" />
                          </div>
                          {i < steps.length - 1 && (
                            <div className="w-px flex-1 bg-gradient-to-b from-[#000000]/10 dark:from-white/10 to-transparent min-h-[24px]" />
                          )}
                        </div>
                        <div className="pb-6">
                          <h4 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-1">
                            {step.title}
                          </h4>
                          <p className="text-xs text-[#8A8A8A] dark:text-[#777777] leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            {/* Requirements + CTA */}
            <div>
              <ScrollReveal delay={0.2}>
                <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-black border border-[#E5E5E5]">
                  <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-5 uppercase tracking-wider">
                    Required Documents
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="size-1.5 rounded-full bg-[#000000] dark:bg-white mt-2 shrink-0" />
                        <span className="text-sm text-[#666666]">{req}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#E5E5E5] pt-5 space-y-3">
                    <Link to="/admissions" className="btn-primary w-full justify-center text-sm">
                      Start Your Application
                      <ArrowRight className="size-4" />
                    </Link>
                    <Link to="/contact" className="btn-ghost w-full justify-center text-sm">
                      Speak with Admissions
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
