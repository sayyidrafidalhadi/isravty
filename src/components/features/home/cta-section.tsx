import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="premium-section bg-gradient-to-br from-[#000000] dark:from-[#111111] to-[#000000] dark:to-[#0A0A0A]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-[#000000]/5 dark:bg-white/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/3 rounded-full blur-[120px]" />
      </div>

      <div className="premium-container relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <Sparkles className="size-6 text-white mx-auto mb-6" />
            <h2 className="heading-xl text-white text-balance mb-6">
              Ready to begin your journey?
            </h2>
            <p className="text-base md:text-lg text-white/60 leading-relaxed mb-10 max-w-lg mx-auto">
              Join a community of scholars and leaders shaping the future through
              knowledge, faith, and service.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/admissions"
                className="btn-primary text-sm"
              >
                Apply for Admission
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-all"
              >
                Contact Admissions
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
