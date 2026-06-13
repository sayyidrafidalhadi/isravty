'use client';

import { useState } from 'react';
import { ScrollReveal, StaggerReveal } from '@/hooks/use-gsap-animations';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const categories = [
  { id: 'building', title: 'Building Construction', desc: 'Fund ongoing and new facility construction', icon: '🏗️' },
  { id: 'food', title: 'Food Support', desc: 'Support meals for students and community', icon: '🍲' },
  { id: 'others', title: 'General Sadaqah', desc: 'General sadaqah and miscellaneous causes', icon: '🤲' },
];

export default function Donate() {
  const [selectedCategory, setSelectedCategory] = useState('building');

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4 text-center">
            Support ISRA
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg text-[#666666] mb-10 text-center max-w-2xl mx-auto">
            Your contributions help us continue our mission of educational excellence and community service
          </p>
        </ScrollReveal>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" stagger={0.1}>
          {categories.map((cat) => (
            <Card
              key={cat.id}
              className={`p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedCategory === cat.id ? 'ring-2 ring-[#1B4332] shadow-lg' : ''
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="text-xl font-semibold font-display text-[#1A1A1A] mb-2">{cat.title}</h3>
              <p className="text-[#666666] text-sm">{cat.desc}</p>
            </Card>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 bg-[#FAFAF9] border-0">
              <h2 className="text-2xl font-semibold font-display text-[#1A1A1A] mb-6">
                Donation Details
              </h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Full Name
                  </label>
                  <Input placeholder="Enter your full name" className="rounded-lg bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Phone Number
                  </label>
                  <Input placeholder="+91 99461 34424" type="tel" className="rounded-lg bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Email Address
                  </label>
                  <Input placeholder="your@email.com" type="email" className="rounded-lg bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Address
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:border-[#1B4332] transition-colors bg-white resize-none"
                    rows={3}
                    placeholder="Enter your address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Amount (₹)
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {[100, 250, 500, 1000, 2500, 5000].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        className="px-4 py-2 bg-white border border-[#EAEAEA] rounded-lg text-sm text-[#666666] hover:border-[#1B4332] hover:text-[#1B4332] transition-colors"
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                  <Input placeholder="Custom amount" type="number" className="rounded-lg bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Payment Method
                  </label>
                  <div className="flex gap-3">
                    {[
                      { id: 'gpay', label: 'G-Pay' },
                      { id: 'phonepe', label: 'PhonePe' },
                      { id: 'paytm', label: 'Paytm' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border border-[#EAEAEA] rounded-lg cursor-pointer hover:border-[#1B4332] transition-colors has-[:checked]:border-[#1B4332] has-[:checked]:bg-[#1B4332]/5"
                      >
                        <input type="radio" name="payment" value={method.id} className="accent-[#1B4332]" />
                        <span className="text-sm font-medium">{method.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Dua Request (Optional)
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:border-[#1B4332] transition-colors bg-white resize-none"
                    rows={2}
                    placeholder="Share your dua request..."
                  />
                </div>
                <Button className="w-full bg-[#1B4332] hover:bg-[#145228] text-white rounded-lg py-6">
                  Proceed to Donate
                </Button>
              </form>
            </Card>

            <Card className="p-8 bg-white border border-[#EAEAEA]">
              <h2 className="text-2xl font-semibold font-display text-[#1A1A1A] mb-6 text-center">
                Scan to Pay
              </h2>
              <div className="bg-[#FAFAF9] rounded-xl p-8 text-center">
                <div className="w-56 h-56 bg-white mx-auto mb-4 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 shadow-sm">
                  <div className="text-center">
                    <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                    <span className="text-gray-400 text-sm">QR Code Placeholder</span>
                  </div>
                </div>
                <p className="text-sm text-[#666666] mb-4">
                  {selectedCategory === 'building' && 'Scan to contribute to building construction'}
                  {selectedCategory === 'food' && 'Scan to support meals for students and community'}
                  {selectedCategory === 'others' && 'Scan for general sadaqah contributions'}
                </p>
                <div className="flex justify-center gap-2">
                  <button className="px-3 py-1.5 bg-gray-100 rounded text-xs text-[#666666] hover:bg-gray-200 transition-colors">
                    ₹100
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 rounded text-xs text-[#666666] hover:bg-gray-200 transition-colors">
                    ₹250
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 rounded text-xs text-[#666666] hover:bg-gray-200 transition-colors">
                    ₹500
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 rounded text-xs text-[#666666] hover:bg-gray-200 transition-colors">
                    ₹1000
                  </button>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-xs text-[#666666]">
                  UPI ID: <span className="font-mono font-medium text-[#1A1A1A]">isravty@upi</span>
                </p>
                <p className="text-xs text-[#666666] mt-1">
                  Or scan the QR code with any UPI app
                </p>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
