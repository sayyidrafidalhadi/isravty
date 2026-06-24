import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, BookOpen, GraduationCap, Image, Sparkles, Star } from 'lucide-react';

const showcases = [
  { title: 'Quran Recitation Competition', year: '2026', category: 'Academic', image: 'from-amber-400 to-orange-500' },
  { title: 'Science Exhibition', year: '2026', category: 'Science', image: 'from-cyan-400 to-blue-500' },
  { title: 'Debate Championship', year: '2025', category: 'Literary', image: 'from-purple-400 to-pink-500' },
  { title: 'Sports Meet', year: '2025', category: 'Sports', image: 'from-green-400 to-emerald-500' },
  { title: 'Cultural Fest Rendezvous', year: '2025', category: 'Cultural', image: 'from-rose-400 to-red-500' },
  { title: 'Alumni Meet', year: '2025', category: 'Events', image: 'from-indigo-400 to-violet-500' },
  { title: 'Art & Calligraphy Expo', year: '2024', category: 'Arts', image: 'from-teal-400 to-cyan-500' },
  { title: 'Community Service Drive', year: '2024', category: 'Social', image: 'from-lime-400 to-green-500' },
];

export default function ShowcasePage() {
  return (
    <main className="min-h-screen pt-24 pb-16 bg-[#FAFAF9] dark:bg-black">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#000000] bg-[#000000]/10 dark:bg-white/10 px-3 py-1 rounded-full mb-3">
              <Sparkles className="size-3.5" />
              Student Showcase
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] dark:text-[#E0E0E0] mb-3">
              ISRA Student Showcase
            </h1>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Celebrating the talents, achievements, and creative works of our students.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {showcases.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.06}>
              <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className={`h-44 bg-gradient-to-br ${item.image} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-white/90 text-[#1A1A1A] dark:bg-[#000000]/90 dark:text-[#E0E0E0] border-0 text-xs">
                      {item.year}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="outline" className="border-white/40 text-white dark:border-[#000000]/40 dark:text-[#000000] text-xs">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image className="size-10 text-white/40" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] group-hover:text-[#000000] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="size-3 text-[#000000] dark:text-white fill-[#000000] dark:fill-white" />
                    <Star className="size-3 text-[#000000] dark:text-white fill-[#000000] dark:fill-white" />
                    <Star className="size-3 text-[#000000] dark:text-white fill-[#000000] dark:fill-white" />
                    <Star className="size-3 text-[#000000] dark:text-white fill-[#000000] dark:fill-white" />
                    <Star className="size-3 text-[#000000] dark:text-white fill-[#000000]/50 dark:fill-white/50" />
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12">
            <Button size="lg" className="bg-[#000000] hover:bg-[#000000] text-white dark:bg-white dark:hover:bg-white dark:text-black px-8 rounded-xl gap-2">
              View All Galleries
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
