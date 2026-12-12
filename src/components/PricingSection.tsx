"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Sparkles,
  BookOpen,
  Users,
  ArrowRight,
  ShieldCheck,
  Building2,
  Rocket,
  Crown,
} from "lucide-react";
import ResponsiveCardCarousel from "@/components/ResponsiveCardCarousel";

interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  icon: typeof Rocket;
  monthlyPrice: number;
  annualPrice: number;
  classLimit: string;
  studentLimit: string;
  highlighted?: boolean;
  ctaText: string;
  features: string[];
}

const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    badge: "Growing Tuition Centers",
    tagline: "Everything a rising tuition center needs to digitize classes, attendance cards, and fees.",
    icon: Rocket,
    monthlyPrice: 4900,
    annualPrice: 3900,
    classLimit: "Up to 15 Classes",
    studentLimit: "Up to 250 Students",
    ctaText: "Start with Starter",
    features: [
      "1 Institute Admin + 1 Admin-Assistant",
      "Dedicated Teacher & Student Portals",
      "Auto-generated Class Names & duplicate NIC/Email checks",
      "Printable CR80 Student ID Cards with barcode & watermark",
      "Full, Half & Free Card monthly fee tracking & receipts",
      "Monthly academy income CSV & printable reports",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most Popular",
    tagline: "Built for established academies managing multiple grades, teachers, and high student volume.",
    icon: Sparkles,
    monthlyPrice: 11900,
    annualPrice: 9500,
    classLimit: "Up to 50 Classes",
    studentLimit: "Up to 1,200 Students",
    highlighted: true,
    ctaText: "Choose Growth Plan",
    features: [
      "Everything in Starter, scaled for busy academies",
      "Up to 5 Admins & Unlimited Admin-Assistants",
      "Class-Wise & Teacher-Wise income analytics studio",
      "Paid vs. Unpaid filters & 12-month student fee matrices",
      "Teacher Full Income & Class-Wise downloadable reports",
      "Custom institute logo on ID Cards, portals & PDF reports",
      "Priority WhatsApp onboarding & migration support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Large Academies",
    tagline: "Unrestricted capacity, white-label branding, and priority infrastructure for flagship institutes.",
    icon: Crown,
    monthlyPrice: 24900,
    annualPrice: 19900,
    classLimit: "Unlimited Classes",
    studentLimit: "Unlimited Students",
    ctaText: "Request Enterprise",
    features: [
      "Everything in Growth with zero capacity ceilings",
      "Unlimited Admins, Assistants, Teachers & Students",
      "Automated daily cloud backups & dedicated media storage",
      "White-label branding & custom domain onboarding",
      "Early access to iOS / Android mobile companion apps",
      "Dedicated account manager & staff training sessions",
    ],
  },
];

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const formatLkr = (amount: number) =>
    amount.toLocaleString("en-US");

  return (
    <section
      id="pricing"
      className="py-24 bg-gradient-to-b from-white via-[#F4FBF7] to-white border-t border-brand-100/70 relative overflow-hidden"
    >
      {/* Subtle Decorative Glows */}
      <div className="absolute top-20 -left-24 w-96 h-96 bg-brand-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 -right-24 w-96 h-96 bg-brand-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-brand-600" />
            <span>Transparent Capacity Pricing</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight leading-tight">
            Simple Plans Scaled to Your{" "}
            <span className="text-brand-600">Classes &amp; Students</span>
          </h2>

          <p className="text-dark-muted text-base sm:text-lg leading-relaxed">
            Pay only for the scale your institute operates at today — based on active classes and enrolled students. Upgrade seamlessly as your academy grows.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-brand-200/90 shadow-xs gap-1">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-dark-forest text-white shadow-soft"
                    : "text-dark-muted hover:text-dark-forest"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-dark-forest text-white shadow-soft"
                    : "text-dark-muted hover:text-dark-forest"
                }`}
              >
                <span>Annual Billing</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                    billingCycle === "annual"
                      ? "bg-brand-500 text-white"
                      : "bg-brand-100 text-brand-700"
                  }`}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards (Desktop Grid / Auto & Arrow Horizontal Carousel on Small & Tablet Screens) */}
        <ResponsiveCardCarousel
          ariaLabel="Instivra pricing plans"
          desktopBreakpoint="lg"
          desktopGridClassName="lg:grid lg:grid-cols-3 lg:gap-8 lg:items-stretch"
          trackClassName="pt-6 pb-4 lg:pt-0 lg:pb-0"
          autoPlayInterval={4800}
        >
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isFeatured = Boolean(plan.highlighted);
            const activePrice =
              billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`h-full relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? "bg-dark-forest text-white border-2 border-brand-500/60 shadow-float lg:-translate-y-4 ring-4 ring-brand-500/10"
                    : "bg-white text-dark-forest border border-brand-100 shadow-card hover:shadow-float hover:-translate-y-1"
                }`}
              >
                {/* Floating Most Popular Pill */}
                {isFeatured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-glow">
                      <Sparkles className="w-3.5 h-3.5" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      {!isFeatured && (
                        <span className="inline-block px-3 py-1 rounded-full bg-surface-mint text-brand-700 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                          {plan.badge}
                        </span>
                      )}
                      <h3
                        className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight ${
                          isFeatured ? "text-white mt-2" : "text-dark-forest"
                        }`}
                      >
                        {plan.name}
                      </h3>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isFeatured
                          ? "bg-brand-500/20 text-brand-300 border border-brand-400/30 mt-2"
                          : "bg-brand-50 text-brand-600 border border-brand-100"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isFeatured ? "text-brand-100/75" : "text-dark-muted"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Price Display */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-sm font-bold ${
                          isFeatured ? "text-brand-300" : "text-brand-600"
                        }`}
                      >
                        LKR
                      </span>
                      <span
                        className={`text-4xl sm:text-[42px] font-extrabold tracking-tight ${
                          isFeatured ? "text-white" : "text-dark-forest"
                        }`}
                      >
                        {formatLkr(activePrice)}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isFeatured ? "text-brand-200/70" : "text-dark-muted"
                        }`}
                      >
                        / month
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1.5 font-medium ${
                        isFeatured ? "text-brand-300/80" : "text-slate-400"
                      }`}
                    >
                      {billingCycle === "annual"
                        ? `Billed annually (LKR ${formatLkr(activePrice * 12)} / year)`
                        : `Or LKR ${formatLkr(plan.annualPrice)}/mo billed annually`}
                    </p>
                  </div>

                  {/* Capacity Metrics Box (Classes + Enrolled Students) */}
                  <div
                    className={`grid grid-cols-2 gap-3 p-3.5 rounded-2xl mb-7 border ${
                      isFeatured
                        ? "bg-white/[0.07] border-white/10"
                        : "bg-surface-mint/70 border-brand-200/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isFeatured
                            ? "bg-brand-500/25 text-brand-300"
                            : "bg-white text-brand-600 shadow-xs"
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isFeatured ? "text-brand-200/70" : "text-dark-muted"
                          }`}
                        >
                          Classes
                        </div>
                        <div
                          className={`text-xs font-extrabold truncate ${
                            isFeatured ? "text-white" : "text-dark-forest"
                          }`}
                        >
                          {plan.classLimit}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isFeatured
                            ? "bg-brand-500/25 text-brand-300"
                            : "bg-white text-brand-600 shadow-xs"
                        }`}
                      >
                        <Users className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isFeatured ? "text-brand-200/70" : "text-dark-muted"
                          }`}
                        >
                          Students
                        </div>
                        <div
                          className={`text-xs font-extrabold truncate ${
                            isFeatured ? "text-white" : "text-dark-forest"
                          }`}
                        >
                          {plan.studentLimit}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isFeatured
                              ? "bg-brand-500/25 text-brand-300"
                              : "bg-brand-100 text-brand-700"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <span
                          className={
                            isFeatured ? "text-brand-50/90" : "text-dark-forest/85"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Link
                  href={`/request-institute?plan=${plan.id}`}
                  className={`w-full py-3.5 px-6 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 transition-all duration-300 ${
                    isFeatured
                      ? "bg-brand-500 hover:bg-brand-400 text-white shadow-glow hover:-translate-y-0.5"
                      : "bg-dark-forest hover:bg-brand-600 text-white shadow-soft hover:-translate-y-0.5"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </ResponsiveCardCarousel>

        {/* Bottom Trust Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-3.5 rounded-2xl bg-white border border-brand-100 shadow-xs text-xs font-semibold text-dark-muted">
            <span className="inline-flex items-center gap-1.5 text-dark-forest">
              <ShieldCheck className="w-4 h-4 text-brand-500" />
              No hidden setup fees
            </span>
            <span className="hidden sm:inline text-brand-200">&bull;</span>
            <span>Free 14-day onboarding trial for verified institutes</span>
            <span className="hidden sm:inline text-brand-200">&bull;</span>
            <span>Upgrade or downgrade anytime as enrollment changes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
