import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, Users, Calendar, GraduationCap, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const steps = [
  { icon: ClipboardCheck, title: 'Submit Inquiry', desc: 'Reach out through our enquiry form, phone, or email to express your interest in joining ISRA.' },
  { icon: FileText, title: 'Application', desc: 'Complete the application form with your academic records, personal details, and programme preferences.' },
  { icon: Users, title: 'Interview & Assessment', desc: 'Attend a personal interview to discuss your academic goals, aspirations, and suitability for the programme.' },
  { icon: Calendar, title: 'Confirmation', desc: 'Receive your admission letter confirming your place, programme details, and important dates.' },
  { icon: GraduationCap, title: 'Enrolment', desc: 'Complete the enrolment process, pay fees, and begin your educational journey with ISRA.' },
];

const programmes = [
  { name: "Mazharul Qura'n Academy", type: 'Islamic Academy', duration: '4 Years', intake: '30 Students' },
  { name: 'Imam Gazzali Model Academy', type: 'Model Academy', duration: '2 Years', intake: '25 Students' },
  { name: 'Hadiya Higher Secondary', type: 'Higher Secondary', duration: '2 Years', intake: '60 Students' },
  { name: "Khadeejathul Kubra Model Academy", type: "Women's Academy", duration: '3 Years', intake: '40 Students' },
];

const requirements = [
  'Completed application form with personal and academic details',
  'Academic transcripts and certificates from previous institutions',
  'Valid identification document (Aadhaar, Passport, or equivalent)',
  'Passport-sized photographs (2 copies)',
  'Recommendation letter from a teacher or community leader (if applicable)',
];

const dates = [
  { label: 'Applications Open', date: 'April 2026' },
  { label: 'Application Deadline', date: 'June 2026' },
  { label: 'Interviews Conducted', date: 'May – July 2026' },
  { label: 'Enrolment Confirmation', date: 'July 2026' },
  { label: 'Academic Year Begins', date: 'August 2026' },
];

const faqs = [
  { q: 'What programmes does ISRA offer?', a: 'ISRA offers a wide range of programmes including Islamic academies, model academies, higher secondary education, women\'s academies, diploma programmes, and integrated UG/PG courses with Islamic studies.' },
  { q: 'What are the admission requirements?', a: 'Requirements include completed application form, academic transcripts, valid ID, passport photographs, and recommendation letters where applicable. Specific requirements vary by programme.' },
  { q: 'Is financial assistance available?', a: 'ISRA provides various forms of financial support and scholarships for deserving students. Please contact our admissions office for detailed information.' },
  { q: 'Can international students apply?', a: 'Yes, ISRA welcomes international students. Additional documentation may be required. Contact our admissions team for specific guidance.' },
  { q: 'What is the application timeline?', a: 'Applications open in April 2026 with a deadline in June 2026. Interviews are conducted from May to July, with the academic year beginning in August 2026.' },
];

const stats = [
  { value: '10+', label: 'Institutions' },
  { value: '450+', label: 'Students Enrolled' },
  { value: '47', label: 'Faculty & Staff' },
  { value: '15+', label: 'Years of Excellence' },
];

export default function Admissions() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero */}
      <section className="premium-section pb-0">
        <div className="premium-container pt-28 md:pt-36">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="section-label section-label-gold mb-4">Admissions</span>
              <h1 className="heading-xl text-balance mb-6">
                Begin your journey{' '}
                <span className="gradient-text">with ISRA</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-lg md:text-xl text-[#666666] leading-relaxed max-w-2xl text-pretty mb-8">
                Join a community dedicated to academic excellence, spiritual growth,
                and meaningful impact. We welcome students who are eager to pursue
                knowledge and make a difference.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="flex flex-wrap gap-3 mb-12">
                <Link to="/admissions" className="btn-primary text-sm" onClick={(e) => e.preventDefault()}>
                  Start Your Application
                  <ArrowRight className="size-4" />
                </Link>
                <a href="tel:+919946134424" className="btn-ghost text-sm">
                  Speak with Admissions
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Stats bar */}
          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-[#E5E5E5] max-w-4xl">
              {stats.map((item) => (
                <div key={item.label}>
                  <div className="text-2xl font-bold font-display text-[#000000]">{item.value}</div>
                  <div className="text-xs text-[#8A8A8A] dark:text-[#777777] font-medium uppercase tracking-wider mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Programmes overview */}
      <section className="premium-section bg-[#FAFAFA]">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-xl mb-12">
                <span className="section-label mb-4">Programmes</span>
                <h2 className="heading-lg text-balance mb-4">
                  Find your path
                </h2>
              </div>
            </ScrollReveal>
            <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-4" stagger={0.06}>
              {programmes.map((prog, i) => (
                <motion.div
                  key={i}
                  className="p-5 rounded-2xl bg-white dark:bg-black border border-[#E5E5E5]/60 dark:border-[#222222]/60 hover:border-[#000000]/10 dark:hover:border-white/10 hover:shadow-sm transition-all duration-500"
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-0.5">{prog.name}</h3>
                      <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">{prog.type}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-4 pt-4 border-t border-[#E5E5E5]/40 dark:border-[#222222]/40">
                    <div className="text-xs text-[#8A8A8A]">
                      <span className="text-[#1A1A1A] dark:text-[#E0E0E0] font-medium">{prog.duration}</span> Duration
                    </div>
                    <div className="text-xs text-[#8A8A8A]">
                      <span className="text-[#1A1A1A] dark:text-[#E0E0E0] font-medium">{prog.intake}</span> Intake
                    </div>
                  </div>
                </motion.div>
              ))}
            </StaggerReveal>
            <ScrollReveal delay={0.2}>
              <div className="mt-6 text-center">
                <Link to="/programmes" className="btn-ghost text-sm">
                  View All Programmes
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Process + Requirements */}
      <section className="premium-section">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-xl mb-12">
                <span className="section-label mb-4">How to Apply</span>
                <h2 className="heading-lg text-balance mb-4">
                  Simple admission process
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Steps */}
              <div>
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
                              {i + 1}. {step.title}
                            </h4>
                            <p className="text-xs text-[#8A8A8A] dark:text-[#777777] leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>

              {/* Requirements + Dates */}
              <div className="space-y-6">
                <ScrollReveal delay={0.15}>
                  <div className="p-6 md:p-7 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
                    <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-5 uppercase tracking-wider">
                      Required Documents
                    </h3>
                    <ul className="space-y-3">
                      {requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="size-4 text-[#000000] mt-0.5 shrink-0" />
                          <span className="text-sm text-[#666666]">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <div className="p-6 md:p-7 rounded-2xl bg-white dark:bg-black border border-[#E5E5E5] dark:border-[#222222]">
                    <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-5 uppercase tracking-wider">
                      Key Dates
                    </h3>
                    <div className="space-y-3">
                      {dates.map((date, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-[#E5E5E5]/40 dark:border-[#222222]/40 last:border-0">
                          <span className="text-sm text-[#666666]">{date.label}</span>
                          <span className="text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">{date.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="premium-section bg-[#FAFAFA]">
        <div className="premium-container">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-12">
                <span className="section-label mb-4">FAQ</span>
                <h2 className="heading-lg text-balance mb-4">
                  Frequently asked questions
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <ScrollReveal key={i} delay={i * 0.04}>
                  <div className="rounded-xl bg-white dark:bg-black border border-[#E5E5E5]/60 dark:border-[#222222]/60 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="flex items-center justify-between w-full px-5 py-4 text-left text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0] hover:bg-[#FAFAFA] dark:hover:bg-black transition-colors"
                    >
                      {faq.q}
                      <ChevronDown className={`size-4 text-[#8A8A8A] dark:text-[#777777] transition-transform duration-200 ${
                        openFaq === i ? 'rotate-180' : ''
                      }`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-4 text-sm text-[#666666] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="premium-section bg-gradient-to-br from-[#000000] to-[#000000] dark:from-[#111111] dark:to-[#0A0A0A]">
        <div className="premium-container">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="heading-xl text-white text-balance mb-6">
                Ready to apply?
              </h2>
              <p className="text-base text-white/60 leading-relaxed mb-8 max-w-md mx-auto">
                Take the first step towards a transformative educational experience.
                Our admissions team is here to guide you.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/admissions" className="btn-primary text-sm" onClick={(e) => e.preventDefault()}>
                  Start Your Application
                  <ArrowRight className="size-4" />
                </Link>
                <a href="tel:+919946134424" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-all">
                  Call Admissions
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
