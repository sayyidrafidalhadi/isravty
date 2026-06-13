'use client';

import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const events = [
  { title: 'ISRA Annual Conference 2024', date: '2024-12-15', location: 'ISRA Campus, Thrissur', status: 'completed' as const },
  { title: 'Women Scholars Summit', date: '2024-12-20', location: 'Vatanappally Convention Center', status: 'upcoming' as const },
  { title: 'Islamic Studies Workshop', date: '2024-12-25', location: 'Online Webinar', status: 'ongoing' as const },
  { title: 'Quran Recitation Competition', date: '2025-01-10', location: 'ISRA Auditorium', status: 'upcoming' as const },
  { title: 'Alumni Meet 2025', date: '2025-02-05', location: 'ISRA Campus', status: 'upcoming' as const },
];

const statusColor = {
  upcoming: 'bg-blue-100 text-blue-800 hover:bg-blue-200' as const,
  ongoing: 'bg-green-100 text-green-800 hover:bg-green-200' as const,
  completed: 'bg-gray-100 text-gray-800 hover:bg-gray-200' as const,
};

export default function Events() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            ISRA Events &amp; Updates
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Stay connected with live and upcoming events
          </p>
        </ScrollReveal>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
          {events.map((event, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold font-display text-[#1A1A1A] group-hover:text-[#1B4332] transition-colors">
                  {event.title}
                </h3>
                <Badge className={statusColor[event.status]}>
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </Badge>
              </div>
              <div className="space-y-2 text-[#666666] text-sm mb-4">
                <p>📅 {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p>📍 {event.location}</p>
              </div>
              <Button variant="link" className="text-[#1B4332] p-0">
                View Details →
              </Button>
            </Card>
          ))}
        </StaggerReveal>
      </div>
    </main>
  );
}
