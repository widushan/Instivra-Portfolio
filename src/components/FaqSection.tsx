"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do we get started with Instivra for our institute?",
      answer:
        "Simply navigate to our 'Request Institute' page and submit your basic institute details (name, official logo, and owner contact information). Our provisioning team reviews your submission, generates your dedicated workspace, and emails you secure Institute Admin credentials to begin adding classes and teachers immediately.",
    },
    {
      question: "Can an institute have multiple Admin accounts?",
      answer:
        "Yes! While each institute begins with a primary Owner/Admin account, our platform team can provision additional sub-administrators or managers tailored to your institute's administrative structure.",
    },
    {
      question: "Why is student-to-student chat completely disabled?",
      answer:
        "Instivra is an academic operating system, not a casual social network. By disabling peer-to-peer messaging, we completely eliminate classroom cyber-bullying, gossip, cheating, and late-night distractions. Students receive announcements strictly from their verified teachers and institute administration.",
    },
    {
      question: "Can teachers see the financial or student data of other teachers?",
      answer:
        "No. Every teacher portal is strictly sandboxed. Teachers can only view the specific classes they have been assigned to deliver, the students enrolled in those classes, and their own class earnings reports.",
    },
    {
      question: "How do students and teachers receive notifications?",
      answer:
        "Notifications are delivered in real time for critical milestone events: student registration, class enrollments, fee payment receipts, and teacher class allocations. Users are notified instantly so no critical update is missed.",
    },
    {
      question: "Is Instivra accessible on mobile devices and tablets?",
      answer:
        "Yes! Instivra's web platform is 100% responsive and optimized for smartphones, iPads, tablets, and desktop workstations. Dedicated native mobile applications are also in active development on our product roadmap.",
    },
  ];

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
                  <span className="font-serif text-base sm:text-lg font-bold text-dark-forest">
                    {faq.question}
                  </span>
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
