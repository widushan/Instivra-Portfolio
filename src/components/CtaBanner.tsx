import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl cta-gradient p-10 sm:p-16 lg:p-20 text-white shadow-float overflow-hidden">

          {/* Background Decorative Rings */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/20 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-brand-300/10 blur-xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">

            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-200 text-xs sm:text-sm font-semibold">
              {/* <Sparkles className="w-4 h-4 text-brand-300" /> */}
              <span>Modernize Your Institution Today</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Ready to Give Your Teachers & Students The Best Experience?
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-brand-100/80 max-w-2xl mx-auto font-normal">
              Say goodbye to administrative chaos. Request your institute workspace today and step into the future of organized education.
            </p>

            {/* Action Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/request-institute"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-brand-500 hover:bg-white hover:text-dark-forest text-white font-bold text-base transition-all duration-300 shadow-glow group"
              >
                Request Your Institute Workspace
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Quick Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-brand-100/70 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-300" />
                <span>Zero Obligation Request</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-300" />
                <span>Verified Fast Onboarding</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-300" />
                <span>Dedicated Technical Support</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
