import { useState } from 'react';
import { ScrollReveal } from '@/hooks/use-gsap-animations';
import { motion } from 'framer-motion';
import { Phone, Building, Heart, Copy, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Donate() {
  const [copied, setCopied] = useState<string | null>(null);
  const phoneNumber = '90722 02949';
  const accountDetails = {
    bank: 'Canara Bank',
    branch: 'Vatanappally',
    name: 'ISRA Educational and Charitable Society',
    account: '114413503888',
    ifsc: 'CNRB0001144',
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  const copyItems = [
    { label: 'Account Number', value: accountDetails.account },
    { label: 'IFSC Code', value: accountDetails.ifsc },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <section className="premium-section">
        <div className="premium-container pt-28 md:pt-36">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="section-label section-label-gold mb-4">Support Our Cause</span>
                <h1 className="heading-xl text-balance mb-6">
                  Support <span className="gradient-text-gold">ISRA</span>
                </h1>
                <p className="text-lg text-[#666666] leading-relaxed max-w-xl mx-auto text-pretty">
                  Your generous contributions help us continue our educational and social
                  welfare initiatives. Together, we can transform lives and build a better tomorrow.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Bank details */}
              <div className="lg:col-span-3">
                <ScrollReveal delay={0.1}>
                  <div className="p-6 md:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
                    <h2 className="heading-md mb-6">Bank Account Details</h2>
                    <div className="space-y-5">
                      <div className="flex items-start gap-3">
                        <Building className="size-4 text-[#000000] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">Bank & Branch</p>
                          <p className="text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">{accountDetails.bank}, {accountDetails.branch}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Building className="size-4 text-[#000000] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">Account Name</p>
                          <p className="text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">{accountDetails.name}</p>
                        </div>
                      </div>
                      {copyItems.map((item) => (
                        <div key={item.label} className="flex items-start gap-3">
                          <Building className="size-4 text-[#000000] mt-0.5 shrink-0" />
                          <div className="flex-1">
                            <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">{item.label}</p>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-mono font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">{item.value}</p>
                              <button
                                onClick={() => handleCopy(item.value)}
                                className="p-1 hover:bg-[#000000]/10 dark:hover:bg-white/10 rounded transition-colors"
                              >
                                {copied === item.value ? (
                                  <Check className="size-3.5 text-green-500" />
                                ) : (
                                  <Copy className="size-3.5 text-[#000000]" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="flex items-start gap-3 pt-3 border-t border-[#E5E5E5]">
                        <Phone className="size-4 text-[#000000] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs text-[#8A8A8A] dark:text-[#777777]">For inquiries</p>
                          <a href={`tel:${phoneNumber.replace(/\s/g, '')}`} className="text-sm font-semibold text-[#000000] hover:underline">
                            {phoneNumber}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Impact stats */}
              <div className="lg:col-span-2">
                <ScrollReveal delay={0.2}>
                  <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#000000] to-[#000000] dark:from-[#111111] dark:to-[#0A0A0A] text-white h-full flex flex-col">
                    <Heart className="size-8 text-white mb-4" />
                    <h3 className="text-lg font-semibold font-display mb-2">Your impact</h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-6">
                      Your contributions help us run educational programmes, provide food kits,
                      support medical needs, and sustain community welfare initiatives.
                    </p>
                    <div className="space-y-3 mt-auto">
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-2xl font-bold font-display text-white">1400+</p>
                        <p className="text-xs text-white/50">Employment Generated</p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-2xl font-bold font-display text-white">13000+</p>
                        <p className="text-xs text-white/50">Food Kits Distributed</p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-2xl font-bold font-display text-white">8000+</p>
                        <p className="text-xs text-white/50">Ramadan Support Kits</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            <ScrollReveal delay={0.3}>
              <div className="text-center mt-12 pt-8 border-t border-[#E5E5E5]">
                <p className="text-sm text-[#8A8A8A] dark:text-[#777777] mb-4">
                  Bank transfer or UPI accepted. Contact us for any assistance.
                </p>
                <Link to="/" className="btn-ghost text-sm">
                  Back to Home
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
