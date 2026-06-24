import { useState } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const newsItems = [
  { title: 'ISRA Scholars Win National Competition', category: 'General News', date: '2024-12-10', excerpt: 'ISRA students demonstrated exceptional knowledge and skills at the national Islamic studies competition.' },
  { title: 'Brainiacs Study Tips: Effective Learning Strategies', category: 'Brainiacs (Study)', date: '2024-12-08', excerpt: 'Discover proven study techniques and learning strategies from top ISRA students.' },
  { title: 'New Research Center Inaugurated', category: 'General News', date: '2024-12-05', excerpt: 'ISRA opens new state-of-the-art research center for Islamic studies.' },
  { title: 'Student Achievement Recognition Day', category: 'General News', date: '2024-11-28', excerpt: 'Annual ceremony honoring outstanding student achievements across all programs.' },
  { title: 'Brainiacs Resource Guide Released', category: 'Brainiacs (Study)', date: '2024-11-20', excerpt: 'Comprehensive study resource guide now available for all ISRA students.' },
  { title: 'Community Outreach Program Success', category: 'General News', date: '2024-11-15', excerpt: 'ISRA community outreach program reaches thousands with educational support.' },
];

const categories = ['All', 'General News', 'Brainiacs (Study)'];

export default function News() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? newsItems : newsItems.filter(n => n.category === activeCategory);

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            ISRA News &amp; Brainiacs
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-8 text-center max-w-2xl mx-auto">
            Stay informed with the latest institutional news and study resources
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              className="rounded-full"
              size="sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
          {filtered.map((article, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold font-display text-[#1A1A1A] line-clamp-2 group-hover:text-[#000000] transition-colors">
                  {article.title}
                </h3>
                <Badge variant={article.category === 'Brainiacs (Study)' ? 'secondary' : 'default'} className="shrink-0 ml-2">
                  {article.category}
                </Badge>
              </div>
              <p className="text-[#666666] text-sm mb-4 line-clamp-3">{article.excerpt}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#666666]">{new Date(article.date).toLocaleDateString()}</span>
                <Button variant="link" className="text-[#000000] p-0 text-sm">
                  Read More →
                </Button>
              </div>
            </Card>
          ))}
        </StaggerReveal>
      </div>
    </main>
  );
}
