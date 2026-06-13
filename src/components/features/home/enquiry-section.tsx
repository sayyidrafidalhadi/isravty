'use client';

import { useState } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Phone, Send, Loader2 } from 'lucide-react';

export default function EnquirySection() {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = new FormData();
      data.append('entry.1649354832', formData.name);
      data.append('entry.1539808957', formData.phone);
      data.append('entry.646013902', formData.address);
      await fetch('https://docs.google.com/forms/u/0/d/e/1FAIpQLSetrqLQLjjV_zQPK-BlPjkZwPe7WypjUHWpkSst8k3etcORWQ/formResponse', {
        method: 'POST', body: data, mode: 'no-cors'
      });
      setStatus({ type: 'success', message: 'Thank you! Your enquiry has been sent successfully.' });
      setFormData({ name: '', phone: '', address: '' });
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1B4332]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A84C]/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4 border-[#C9A84C] text-[#C9A84C] text-xs tracking-widest uppercase px-4 py-1.5">
              Contact Us
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4">
              Have any Questions?
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              We are here to help. Reach out to us and we will get back to you as soon as possible.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <ScrollReveal delay={0.1}>
            <div className="space-y-8 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1B4332] rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#1A1A1A] mb-1">Our Location</h4>
                  <p className="text-[#666666] text-sm leading-relaxed">
                    Isra Campus, Vatanappally, Thrissur
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A84C] rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#1A1A1A] mb-1">Phone</h4>
                  <p className="text-[#666666] text-sm">+91 90722 02949</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="border border-white/20 bg-white/70 backdrop-blur-lg shadow-xl p-1">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Full Name</label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-11 bg-white/80 border-gray-200 focus:border-[#1B4332] text-sm rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Phone Number</label>
                    <Input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-11 bg-white/80 border-gray-200 focus:border-[#1B4332] text-sm rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Address</label>
                    <textarea
                      rows={3}
                      placeholder="Enter your address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 resize-none h-24"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#1B4332] hover:bg-[#145228] text-white h-12 rounded-full gap-2"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {submitting ? 'Sending...' : 'Send Enquiry'}
                  </Button>
                  {status && (
                    <div
                      className={`p-3 rounded-lg text-sm text-center ${
                        status.type === 'success'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {status.message}
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
