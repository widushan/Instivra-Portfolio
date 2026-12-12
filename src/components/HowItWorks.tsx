import { ClipboardCheck, KeyRound, UserPlus2, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";
import ResponsiveCardCarousel from "@/components/ResponsiveCardCarousel";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Request Institute",
      subtitle: "Quick Application",
      description:
        "Submit your institute name, official logo, and owner contact details through our secure onboarding portal.",
      icon: ClipboardCheck,
      bgColor: "bg-surface-mint",
      borderColor: "border-brand-200",
      accent: "text-brand-600",
    },
    {
      number: "02",
      title: "Verification & Setup",
      subtitle: "Instant Provisioning",
      description:
        "Our team reviews the application, generates your isolated institute workspace, and sends secure admin credentials.",
      icon: KeyRound,
      bgColor: "bg-surface-peach",
      borderColor: "border-orange-200",
      accent: "text-orange-600",
    },
    {
      number: "03",
      title: "Build Your Ecosystem",
      subtitle: "Add Classes & Tutors",
      description:
        "Log into your Admin Dashboard. Create classes, assign delivering teachers, and register your students in minutes.",
      icon: UserPlus2,
      bgColor: "bg-surface-blue",
      borderColor: "border-blue-200",
      accent: "text-blue-600",
    },
    {
      number: "04",
      title: "Seamless Management",
      subtitle: "Full-Speed Growth",
      description:
        "Track class fees in real-time, broadcast announcements, share study materials, and experience hassle-free operations.",
      icon: Rocket,
      bgColor: "bg-surface-lavender",
      borderColor: "border-purple-200",
      accent: "text-purple-600",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <span>Simple Onboarding Flow</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            How Instivra Powers Your Institute in 4 Steps
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            From your initial request to full classroom synchronization — get up and running without technical headaches.
          </p>
        </div>

        {/* 4 Steps Grid (Desktop) / Auto & Arrow Horizontal Carousel (<768px) */}
        <ResponsiveCardCarousel
          ariaLabel="How Instivra works in 4 steps"
          desktopBreakpoint="md"
          desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 relative"
          autoPlayInterval={4000}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className={`h-full rounded-3xl p-7 border ${step.bgColor} ${step.borderColor} shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5`}
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-extrabold text-dark-forest/30 group-hover:text-brand-500 transition-colors">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-white text-dark-forest flex items-center justify-center shadow-xs border border-black/5 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-dark-forest" />
                    </div>
                  </div>

                  <span className={`text-xs font-bold uppercase tracking-wider ${step.accent} block mb-1`}>
                    {step.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-dark-forest mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-dark-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-[11px] font-semibold text-dark-forest">
                  <span>Step {idx + 1} of 4</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </ResponsiveCardCarousel>

        {/* Action Link below */}
        <div className="mt-14 text-center">
          <Link
            href="/request-institute"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-soft hover:shadow-glow transition-all"
          >
            Start with Step 1: Request Your Institute Workspace
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
