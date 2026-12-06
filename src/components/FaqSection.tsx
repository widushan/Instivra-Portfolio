"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/seo";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = FAQS;

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            {/* <HelpCircle className="w-3.5 h-3.5 text-brand-500" /> */}
            <span>Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Everything you need to know about onboarding your institute and managing your classes with Instivra.
          </p>
        </div>

        {/* Accordion List (Image 2 Upwise Style) */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${isOpen
                    ? "bg-surface-mint/30 border-brand-300 shadow-sm"
                    : "bg-[#FAFCFB] border-brand-100/80 hover:border-brand-200"
                  }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-serif text-base sm:text-lg font-bold text-dark-forest">
                    {faq.question}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen
                        ? "bg-brand-500 text-white rotate-180"
                        : "bg-white border border-brand-100 text-dark-forest"
                      }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-dark-forest/80 leading-relaxed border-t border-brand-100/50 pt-3 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
