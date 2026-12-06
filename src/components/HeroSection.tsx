"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Star,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden hero-gradient">
      {/* Decorative background ambient blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-5 w-80 h-80 bg-surface-peach/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Heading, Pitch, & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Pill Badge */}
            {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100/80 border border-brand-200 text-brand-800 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-brand-500 fill-brand-500" />
              <span>Smarter Education Institute Operating System</span>
            </div> */}

            {/* Main Heading (Image 2 Upwise Serif Style) */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-dark-forest leading-[1.15]">
              Smarter Management. <br />
              <span className="text-brand-500 relative inline-block">
                Stronger Classes.
                {/* <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-brand-300"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                >
                  <path d="M0,10 Q50,0 100,10" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg> */}
              </span>{" "}
              Brighter Minds.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-dark-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Instivra unites institute owners, teachers, and students into one synchronized workflow.
              Automate class schedules, track fees without revenue leakage, and enable safe, controlled messaging.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/request-institute"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all duration-300 transform hover:-translate-y-0.5 group"
              >
                Request Your Institute
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
              </Link>

              <Link
                href="#roles"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-brand-50 text-dark-forest font-semibold text-base border border-brand-100 shadow-card hover:border-brand-300 transition-all duration-300"
              >
                Explore Roles & Matrix
              </Link>
            </div>

            {/* Social Proof & Rating Strip (Image 1 & 2 Style) */}
            <div className="pt-6 border-t border-brand-100/70 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-dark-forest">
              {/* Star Rating & Avatars */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <Image
                    src="/images/ins1.jpg"
                    alt="Director 1"
                    width={60}
                    height={60}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                  <Image
                    src="/images/ins2.jpg"
                    alt="Director 2"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                  <Image
                    src="/images/ins3.jpg"
                    alt="Director 3"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                  <div className="w-10 h-10 rounded-full bg-brand-950 border-2 border-white flex items-center justify-center text-white text-[11px] font-bold shadow-xs">
                    +10
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="font-bold text-dark-forest text-sm ml-1">4.9/5</span>
                  </div>
                  <span className="text-xs text-dark-muted font-medium">Trusted by Institute Directors</span>
                </div>
              </div>

              <div className="h-6 w-px bg-brand-200 hidden sm:block" />

              <div className="flex items-center gap-2 text-dark-muted font-medium text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 text-brand-500" />
                <span>Zero Student Distraction Certified</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Student Showcase (EducateX Style with Full Uncropped Image & Avatars) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">

            {/* Main Showcase Container */}
            <div className="relative w-full max-w-[390px] sm:max-w-[440px] mx-auto">

              {/* Top-Right Decorative Dot Matrix Grid (nested in the cutout notch) */}
              <div className="absolute top-[15%] right-1 sm:right-2 grid grid-cols-5 gap-2 opacity-35 z-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-brand-900" />
                ))}
              </div>

              {/* Subtle ambient glow behind the cutout */}
              <div className="absolute inset-x-8 bottom-4 top-20 rounded-[44px] bg-brand-400/20 blur-2xl -z-10 pointer-events-none" />

              {/* Full Uncropped Hero Student Cutout Image */}
              <Image
                src="/images/hero-student.webp"
                alt="Instivra Student Learning Experience"
                width={525}
                height={640}
                priority
                className="w-full h-auto block object-contain select-none relative z-10 drop-shadow-[0_18px_32px_rgba(15,42,36,0.12)]"
              />

              {/* Floating Frosted Glass Card (Bottom-Left) */}
              <div className="absolute bottom-8 -left-3 sm:-left-10 z-30 glass-card bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 pr-5 sm:pr-6 border border-white/80 shadow-float flex items-center gap-3.5 animate-float-slow">
                {/* Overlapping Avatar Stack (The 3 uploaded avatars) */}
                <div className="flex -space-x-3 items-center">
                  <Image
                    src="/images/avatar1.avif"
                    alt="Instructor 1"
                    width={44}
                    height={44}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                  <Image
                    src="/images/avatar2.avif"
                    alt="Instructor 2"
                    width={44}
                    height={44}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                  <Image
                    src="/images/avatar3.avif"
                    alt="Instructor 3"
                    width={44}
                    height={44}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                </div>

                {/* Counter & Label */}
                <div className="flex flex-col">
                  <span className="font-serif text-lg sm:text-xl font-extrabold text-dark-forest leading-none">
                    130+
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-dark-muted mt-0.5 whitespace-nowrap">
                    Expert Instructors
                  </span>
                </div>
              </div>

              {/* Decorative Floating Active Status Pill (Top-Right) */}
              <div className="hidden sm:flex absolute top-6 -right-4 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-soft border border-brand-100 text-xs font-bold text-dark-forest">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                <span>Active Classes</span>
              </div>

            </div>

          </div>

        </div>

        {/* Brand Bar / Strip (Image 2 Upwise Accepted into Companies style) */}
        {/* <div className="mt-20 pt-10 border-t border-brand-200/60">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-dark-muted mb-6">
            Engineered For Sri Lankan & Global Education Excellence
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-serif text-lg font-bold text-dark-forest tracking-wider">APEX ACADEMY</span>
            <span className="font-serif text-lg font-bold text-dark-forest tracking-wider">ROYAL INSTITUTE</span>
            <span className="font-serif text-lg font-bold text-dark-forest tracking-wider">SIPNENA CAMPUS</span>
            <span className="font-serif text-lg font-bold text-dark-forest tracking-wider">HORIZON HIGHER ED</span>
            <span className="font-serif text-lg font-bold text-dark-forest tracking-wider">LAKMA TUITION</span>
          </div>
        </div> */}

      </div>
    </section>
  );
}
