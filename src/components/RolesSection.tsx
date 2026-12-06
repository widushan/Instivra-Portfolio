"use client";

import { useState } from "react";
import { 
  Building2, 
  GraduationCap, 
  UserCheck, 
  Check, 
  ShieldAlert, 
  ArrowRight, 
  MessageSquare, 
  BarChart3, 
  BellRing,
  Wallet
} from "lucide-react";
import Link from "next/link";

export default function RolesSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const roles = [
    {
      id: "admin",
      title: "Institute Admin (Owner)",
      badge: "Full Institute Governance",
      icon: Building2,
      color: "brand",
      bgGradient: "from-brand-500/10 to-brand-100/30",
      accentBg: "bg-brand-500",
      textColor: "text-brand-600",
      tagline: "Total control over teachers, classes, student registers, and institutional revenue.",
      capabilities: [
        "Register & invite teachers and students with secure credentials",
        "Create subjects, timetable schedules, and assign delivering teachers",
        "View comprehensive dashboard analytics: active enrollments, fees collected vs unpaid balances",
        "Two-way communication channel with teachers for smooth coordination",
        "Direct one-way broadcast of announcements & documents to individual, selected, or all students",
      ],
      chatSummary: {
        toTeachers: "Bidirectional (Two-way)",
        toStudents: "Direct One-Way Broadcast (No reply clutter)",
      },
      stats: [
        { label: "Management Scope", value: "100%" },
        { label: "Financial Audits", value: "Live" },
        { label: "Direct Broadcast", value: "Instant" },
      ],
    },
    {
      id: "teacher",
      title: "Teacher Portal",
      badge: "Educator Empowerment",
      icon: GraduationCap,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-100/30",
      accentBg: "bg-emerald-600",
      textColor: "text-emerald-600",
      tagline: "Dedicated workspace for delivering classes, student count analytics, and resource delivery.",
      capabilities: [
        "Access classes delivered, enrolled student counts, and schedule details",
        "Track class-specific fee collection reports and personal payment analytics",
        "Deliver class notes, revision documents, past papers, and urgent notices",
        "Targeted messaging to a single student, students in selected classes, or all enrolled students",
        "Real-time alerts when assigned to deliver new classes by the institute admin",
      ],
      chatSummary: {
        toTeachers: "Collaborative via Admin",
        toStudents: "One-Way Resource & Notice Sharing",
      },
      stats: [
        { label: "Focus", value: "Class Delivery" },
        { label: "Doc Sharing", value: "Unlimited" },
        { label: "Revenue Share", value: "Transparent" },
      ],
    },
    {
      id: "student",
      title: "Student Portal",
      badge: "Distraction-Free Learning",
      icon: UserCheck,
      color: "blue",
      bgGradient: "from-blue-500/10 to-sky-100/30",
      accentBg: "bg-blue-600",
      textColor: "text-blue-600",
      tagline: "Crystal-clear visibility into enrolled classes, class schedules, and fee payment receipts.",
      capabilities: [
        "View enrolled classes, schedule timings, and assigned subject teachers",
        "Real-time fee payment status (Paid / Due status with digital payment proof)",
        "Instant notifications for new enrollments, class updates, and receipt confirmations",
        "Zero peer-to-peer chatting to prevent distractions, cyber-bullying, and academic derailment",
        "Direct access to study materials shared by delivering teachers",
      ],
      chatSummary: {
        toTeachers: "Receive Notices Only",
        toStudents: "Blocked (Safe & Private)",
      },
      stats: [
        { label: "Payment Receipts", value: "Instant" },
        { label: "Distraction", value: "0%" },
        { label: "Safety", value: "Protected" },
      ],
    },
  ];

  const currentRole = roles[activeTab];

  return (
    <section id="roles" className="py-24 bg-[#F8FAF9] border-y border-brand-100/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <span>Role-Based Access Control</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Tailored Experiences for Every Stakeholder
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Instivra eliminates confusion with purpose-built permissions. Every role accesses exactly what they need — nothing more, nothing less.
          </p>

          {/* Interactive Role Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            {roles.map((role, idx) => {
              const Icon = role.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-dark-forest text-white shadow-soft scale-105"
                      : "bg-white text-dark-forest border border-brand-100 hover:border-brand-300 hover:bg-brand-50/50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-400" : "text-dark-muted"}`} />
                  <span>{role.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Role Deep Dive Showcase */}
        <div className="mt-14 max-w-5xl mx-auto rounded-3xl bg-white border border-brand-100 shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 ${currentRole.textColor}`}>
                  {currentRole.badge}
                </span>
                <span className="text-xs text-dark-muted font-medium">Role {activeTab + 1} of 3</span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark-forest">
                  {currentRole.title}
                </h3>
                <p className="text-sm text-dark-muted mt-2 leading-relaxed">
                  {currentRole.tagline}
                </p>
              </div>

              {/* Capabilities List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dark-forest">
                  Key Capabilities & Privileges
                </h4>
                <ul className="space-y-2.5">
                  {currentRole.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-dark-forest">
                      <div className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Request Link */}
              <div className="pt-4">
                <Link
                  href="/request-institute"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors group"
                >
                  Onboard Your Institute to Access this Role
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Card: Feature Highlights & Summary */}
            <div className={`lg:col-span-5 p-8 sm:p-10 bg-gradient-to-br ${currentRole.bgGradient} border-t lg:border-t-0 lg:border-l border-brand-100 flex flex-col justify-between`}>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${currentRole.accentBg} text-white flex items-center justify-center shadow-md`}>
                    <currentRole.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-dark-forest">
                      Controlled Workspace
                    </div>
                    <div className="text-xs text-dark-muted">Synchronized Live Data</div>
                  </div>
                </div>

                {/* Communication Rule Card */}
                <div className="p-4 rounded-2xl bg-white/90 border border-brand-200/60 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-dark-forest">
                    <MessageSquare className="w-4 h-4 text-brand-500" />
                    <span>Communication Privileges</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                      <span className="text-dark-muted">To Teachers:</span>
                      <span className="font-semibold text-dark-forest">{currentRole.chatSummary.toTeachers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-dark-muted">To Students:</span>
                      <span className="font-semibold text-dark-forest">{currentRole.chatSummary.toStudents}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Metric Snapshot */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {currentRole.stats.map((st, sIdx) => (
                    <div key={sIdx} className="p-3 rounded-xl bg-white/80 border border-brand-100 text-center">
                      <div className="text-xs text-dark-muted font-medium">{st.label}</div>
                      <div className="text-sm font-bold font-serif text-dark-forest mt-1">{st.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <div className="p-3 rounded-xl bg-brand-950 text-white text-xs flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Protected by authenticated credentials issued by the institute admin.</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
