import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Shield, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-forest text-white pt-20 pb-10 border-t border-brand-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-brand-900">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <div className="h-12 sm:h-[54px] w-[160px] sm:w-[180px] overflow-hidden flex items-center">
                <Image
                  src="/images/footer-logo.png"
                  alt="Instivra - Smart Institute Management"
                  width={1671}
                  height={941}
                  className="w-[122%] max-w-none h-auto -ml-[11%] translate-y-[4px] object-contain group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
            </Link>
            <p className="text-brand-100/70 text-sm leading-relaxed max-w-sm">
              The purpose-built class management system engineered for high-performance tuition institutes, academies, and private learning centers.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-900/80 text-brand-300 text-xs font-medium border border-brand-800">
                <Shield className="w-3.5 h-3.5 text-brand-400" /> Enterprise-Grade Security
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-900/80 text-brand-300 text-xs font-medium border border-brand-800">
                ⚡ 99.9% Uptime
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h2 className="font-serif text-lg font-semibold text-white tracking-wide">Platform</h2>
            <ul className="space-y-2.5 text-sm text-brand-100/70">
              <li>
                <Link href="/#features" className="hover:text-brand-400 transition-colors">
                  Core Features
                </Link>
              </li>
              <li>
                <Link href="/#roles" className="hover:text-brand-400 transition-colors">
                  Platform Roles
                </Link>
              </li>
              <li>
                <Link href="/#communication" className="hover:text-brand-400 transition-colors">
                  Controlled Chat
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-brand-400 transition-colors">
                  Onboarding Steps
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-brand-400 transition-colors">
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Role Solutions */}
          <div className="space-y-4">
            <h2 className="font-serif text-lg font-semibold text-white tracking-wide">Who It Serves</h2>
            <ul className="space-y-2.5 text-sm text-brand-100/70">
              <li>
                <span className="text-white font-medium block">Institute Owners</span>
                <span className="text-xs text-brand-200/60">Complete management & audits</span>
              </li>
              <li>
                <span className="text-white font-medium block mt-2">Teachers & Tutors</span>
                <span className="text-xs text-brand-200/60">Class delivery & resource sharing</span>
              </li>
              <li>
                <span className="text-white font-medium block mt-2">Students & Parents</span>
                <span className="text-xs text-brand-200/60">Payment status & class schedules</span>
              </li>
            </ul>
          </div>

          {/* Contact & Request */}
          <div className="space-y-4">
            <h2 className="font-serif text-lg font-semibold text-white tracking-wide">Get Started</h2>
            <p className="text-xs text-brand-100/70 leading-relaxed">
              Ready to modernize your institute? Submit your institute registration request now.
            </p>
            <Link
              href="/request-institute"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm transition-all shadow-md shadow-brand-500/20"
            >
              Request Institute
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="pt-2 space-y-2 text-xs text-brand-100/60">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-400" />
                <span>support@instivra.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-400" />
                <span>+94 (0) 77 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-400" />
                <span>Colombo, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-200/50 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
            <p>© {new Date().getFullYear()} Instivra. All rights reserved.</p>
            <span className="hidden sm:inline text-brand-200/30">&bull;</span>
            <p>
              Developed by{" "}
              <a
                href="https://pasindu-widushan.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-200/70 hover:text-brand-300 transition-colors"
              >
                PASINDU K.W
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-300 transition-colors">Security Overview</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
