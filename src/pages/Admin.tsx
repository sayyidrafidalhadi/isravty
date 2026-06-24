import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const sections = [
  { title: 'Events CMS', desc: 'Create, edit, and delete events', icon: '📅', color: 'bg-blue-50' },
  { title: 'News CMS', desc: 'Create and publish news articles', icon: '📰', color: 'bg-purple-50' },
  { title: 'Applications Manager', desc: 'View and update admission applications', icon: '📋', color: 'bg-green-50' },
  { title: 'Subscriber List', desc: 'View and manage WhatsApp subscribers', icon: '📱', color: 'bg-yellow-50' },
  { title: 'Donation Records', desc: 'View and filter donation records', icon: '💰', color: 'bg-red-50' },
  { title: 'Achievements Manager', desc: 'Add and edit student achievements', icon: '🏆', color: 'bg-indigo-50' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen pt-24 pb-16 dark:bg-black">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] dark:text-[#E0E0E0] mb-4 text-center">
            Admin Dashboard
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center">
            Manage all aspects of the ISRA platform
          </p>
        </ScrollReveal>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
          {sections.map((section, i) => (
            <Card key={i} className={`p-6 ${section.color} border-0 hover:shadow-lg transition-all duration-300 group`}>
              <div className="text-4xl mb-4">{section.icon}</div>
              <h3 className="text-xl font-semibold font-display text-[#1A1A1A] dark:text-[#E0E0E0] mb-2">{section.title}</h3>
              <p className="text-sm text-[#666666] mb-4">{section.desc}</p>
              <Button size="sm" className="bg-[#000000] hover:bg-[#000000] text-white dark:bg-white dark:hover:bg-white dark:text-black rounded-full">
                Manage
              </Button>
            </Card>
          ))}
        </StaggerReveal>
      </div>
    </div>
  );
}
