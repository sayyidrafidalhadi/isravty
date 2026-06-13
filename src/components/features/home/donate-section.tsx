'use client';

import { useState, useEffect } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Banknote, QrCode, Building2 } from 'lucide-react';

export default function DonateSection() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showModal]);

  return (
    <section className="py-20 bg-[#FAFAF9]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4 border-[#C9A84C] text-[#C9A84C] text-xs tracking-widest uppercase px-4 py-1.5">
              Support Our Mission
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4">
              Support Our Mission
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Your contributions help us continue our work in education, research, and community service.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <ScrollReveal delay={0.1}>
            <Card className="p-8 border border-[#1B4332]/10 bg-white h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#1A1A1A]">Bank Transfer</h3>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-[#666666]">Account Name</span>
                  <span className="text-[#1A1A1A] font-medium text-right max-w-[60%]">Islamic Service And Research Association</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-[#666666]">Account Number</span>
                  <span className="text-[#1A1A1A] font-mono font-semibold">0317073000042431</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-[#666666]">IFSC Code</span>
                  <span className="text-[#1A1A1A] font-mono font-semibold">SIBL0000317</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-[#666666]">Branch</span>
                  <span className="text-[#1A1A1A] font-medium text-right max-w-[60%]">South Indian Bank, Vatanappally</span>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="p-8 border border-[#1B4332]/10 bg-white h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#C9A84C] rounded-lg flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#1A1A1A]">UPI / Digital</h3>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center gap-6">
                <div className="w-48 h-48 bg-gradient-to-br from-[#1B4332] to-[#145228] rounded-xl flex items-center justify-center shadow-lg">
                  <QrCode className="w-20 h-20 text-white/30" />
                </div>
                <p className="text-sm text-[#666666] text-center">
                  Scan the QR code or tap the button below to donate via UPI
                </p>
                <Button
                  onClick={() => setShowModal(true)}
                  className="bg-[#C9A84C] hover:bg-[#B89540] text-white px-8 rounded-full h-12 gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  Donate via UPI
                </Button>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setShowModal(false)}
        >
          <Card
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 text-[#666666]" />
            </button>
            <CardContent className="p-8 text-center">
              <div className="w-56 h-56 bg-gradient-to-br from-[#1B4332] to-[#145228] rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <QrCode className="w-24 h-24 text-white/30" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#1A1A1A] mb-2">
                Scan to Donate
              </h3>
              <p className="text-sm text-[#666666]">
                Scan this QR code with any UPI app to make a donation
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
