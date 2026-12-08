"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "/#features" },
    { name: "Roles", href: "/#roles" },
    { name: "Pricing", href: "/#pricing" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Communication", href: "/#communication" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner Strip */}
      <div className="bg-brand-950 text-brand-100 text-xs py-2 px-4 text-center flex items-center justify-center gap-2 font-medium tracking-wide">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 text-[11px] font-semibold">
          {/* <Sparkles className="w-3 h-3 text-brand-400" /> New */}
        </span>
        <span>The modern all-in-one class management platform for forward-thinking institutes</span>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${scrolled
            ? "glass-nav border-b border-brand-100/60 shadow-soft py-3"
            : "bg-transparent py-4 md:py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="h-12 sm:h-[52px] w-[152px] sm:w-[172px] overflow-hidden flex items-center">
              <Image
                src="/images/instivra-logo.png"
                alt="Instivra - Smart Institute Management"
                width={1672}
                height={941}
                priority
                className="w-[122%] max-w-none h-auto -ml-[11%] translate-y-[3px] object-contain group-hover:scale-[1.03] transition-transform duration-200"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-dark-forest/80 hover:text-brand-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-500 hover:after:w-full after:transition-all after:duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/request-institute"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold shadow-soft hover:shadow-glow transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Request Institute
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-dark-forest hover:bg-brand-50 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden glass-nav border-b border-brand-100 shadow-xl px-6 py-6 mt-2 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-dark-forest hover:text-brand-600 py-1 border-b border-brand-50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href="/request-institute"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-soft"
                >
                  Request Institute
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
