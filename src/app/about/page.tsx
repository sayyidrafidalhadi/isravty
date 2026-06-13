'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const milestones = [
  { year: '2009', title: 'Foundation', desc: 'ISRA was established in Vatanappally, Thrissur, with a vision to integrate Islamic and secular education.' },
  { year: '2012', title: 'First Campus', desc: 'Opened the first dedicated campus for holistic educational programs.' },
  { year: '2015', title: "Women's Academy", desc: 'Launched Khadeejathul Kubra Model Academy, expanding access for women.' },
  { year: '2018', title: 'Research Initiative', desc: 'Established research centres for advanced Islamic studies and community development.' },
  { year: '2021', title: 'Digital Expansion', desc: 'Introduced online learning platforms to reach a global audience.' },
  { year: '2024', title: 'Vision 2030', desc: 'Launched the Vision 2030 strategic plan for sustainable growth and impact.' },
];

const values = [
  { title: 'Faith & Integrity', desc: 'Rooted in Islamic principles, we uphold honesty, transparency, and moral excellence in all endeavours.' },
  { title: 'Knowledge & Wisdom', desc: 'We believe in the pursuit of knowledge — both spiritual and secular — as a lifelong journey.' },
  { title: 'Empowerment', desc: 'Empowering individuals, especially women, with the tools and confidence to lead and inspire.' },
  { title: 'Community Service', desc: 'Dedicated to serving humanity through education, social welfare, and cultural enrichment.' },
  { title: 'Excellence', desc: 'Striving for the highest standards in education, research, and community engagement.' },
  { title: 'Inclusivity', desc: 'Embracing diversity and fostering an environment of mutual respect and understanding.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            About ISRA
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-12 text-center max-w-3xl mx-auto">
            Islamic Service & Research Association — shaping leaders and transforming lives since 2009
          </p>
        </ScrollReveal>

        <div className="max-w-5xl mx-auto space-y-16">
          <ScrollReveal>
            <div>
              <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-[#666666] leading-relaxed">
                <p>
                  Founded in 2009 and nestled in the picturesque environment of Vatanappally, Thrissur,
                  ISRA is a sought-after destination for all-round educational and social activities.
                  With multidisciplinary courses that combine secular and spiritual education, ISRA brings
                  up a generation of well-trained scholars — especially women — ready to take on the
                  challenges of the modern world.
                </p>
                <p>
                  What began as a small initiative has grown into a comprehensive educational network
                  spanning multiple institutions, research centres, and community programmes. Our journey
                  reflects two decades of educational legacy driven by result-oriented vision and
                  well-directed leadership that has garnered the attention and trust of people from all
                  walks of life.
                </p>
                <p>
                  Today, ISRA stands as a beacon of holistic education, nurturing minds and building
                  character through a unique blend of Islamic values and contemporary knowledge.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-6">
                Our Mission &amp; Vision
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-8 bg-[#1B4332] text-white">
                  <h3 className="text-2xl font-display font-semibold mb-4">Our Mission</h3>
                  <p className="leading-relaxed text-white/90">
                    To provide accessible, high-quality education that integrates Islamic teachings with
                    modern knowledge, empowering individuals to become compassionate leaders and
                    responsible citizens who contribute positively to society.
                  </p>
                </Card>
                <Card className="p-8 border-2 border-[#1B4332]">
                  <h3 className="text-2xl font-display font-semibold mb-4 text-[#1A1A1A]">Our Vision</h3>
                  <p className="leading-relaxed text-[#666666]">
                    A world where education transcends boundaries — nurturing faith, fostering knowledge,
                    and inspiring action for a just, enlightened, and prosperous global community.
                  </p>
                </Card>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-8 text-center">
                Our Core Values
              </h2>
              <StaggerReveal
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                stagger={0.08}
              >
                {values.map((v, i) => (
                  <Card key={i} className="p-6 hover:shadow-lg transition-all duration-300 group">
                    <h3 className="text-xl font-semibold font-display text-[#1A1A1A] group-hover:text-[#1B4332] transition-colors mb-3">
                      {v.title}
                    </h3>
                    <p className="text-[#666666] leading-relaxed">{v.desc}</p>
                  </Card>
                ))}
              </StaggerReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-8 text-center">
                Our Journey
              </h2>
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#C9A84C]/30 md:-translate-x-px" />
                <div className="space-y-8">
                  {milestones.map((m, i) => (
                    <div
                      key={i}
                      className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                        i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                    >
                      <div className="hidden md:block flex-1" />
                      <div className="absolute left-4 md:left-1/2 top-1 w-4 h-4 rounded-full bg-[#C9A84C] border-4 border-white shadow md:-translate-x-2 z-10" />
                      <div className="flex-1 pl-10 md:pl-0">
                        <span className="inline-block text-sm font-bold text-[#C9A84C] mb-1">{m.year}</span>
                        <h3 className="text-xl font-semibold font-display text-[#1A1A1A] mb-2">{m.title}</h3>
                        <p className="text-[#666666] leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="text-center bg-[#F9F6EF] rounded-2xl p-12">
              <h2 className="text-3xl font-display font-bold text-[#1A1A1A] mb-4">
                Join Us on Our Mission
              </h2>
              <p className="text-lg text-[#666666] mb-8 max-w-2xl mx-auto">
                Whether you are a student, educator, donor, or well-wisher, there are many ways to
                be part of the ISRA community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/admissions">
                  <Button
                    size="lg"
                    className="bg-[#1B4332] hover:bg-[#145228] text-white px-8 py-6 rounded-full"
                  >
                    Apply for Admissions
                  </Button>
                </Link>
                <Link href="/donate">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white px-8 py-6 rounded-full"
                  >
                    Support ISRA
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
