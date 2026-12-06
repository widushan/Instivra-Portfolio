"use client";

import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  BookOpen, 
  FileUp, 
  CheckCircle, 
  Clock, 
  Send, 
  Calendar,
  AlertCircle
} from "lucide-react";

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<"admin" | "teacher" | "student">("admin");

  return (
    <section className="py-24 bg-[#FAFCFB] border-t border-brand-100/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <LayoutDashboard className="w-3.5 h-3.5 text-brand-500" />
            <span>Interactive Platform UI</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Clean, High-Speed Dashboards Built For Modern Institutes
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Experience how seamlessly Instivra adapts to each user role with intuitive controls and real-time operational feedback.
          </p>

          {/* Tab Selector Buttons */}
          <div className="inline-flex p-1.5 rounded-full bg-white border border-brand-200/80 shadow-xs gap-1 mt-4">
            <button
              onClick={() => setActiveTab("admin")}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "admin"
                  ? "bg-dark-forest text-white shadow-soft"
                  : "text-dark-muted hover:text-dark-forest"
              }`}
            >
              Institute Admin View
            </button>
            <button
              onClick={() => setActiveTab("teacher")}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "teacher"
                  ? "bg-dark-forest text-white shadow-soft"
                  : "text-dark-muted hover:text-dark-forest"
              }`}
            >
              Teacher Workspace View
            </button>
            <button
              onClick={() => setActiveTab("student")}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "student"
                  ? "bg-dark-forest text-white shadow-soft"
                  : "text-dark-muted hover:text-dark-forest"
              }`}
            >
              Student Portal View
            </button>
          </div>
        </div>

        {/* Dashboard Preview Frame */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-brand-100 shadow-float overflow-hidden">
          
          {/* Top Browser Bar Mockup */}
          <div className="px-6 py-3.5 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            </div>
            <div className="px-4 py-1 rounded-full bg-white border border-gray-200 text-[11px] font-mono text-gray-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              app.instivra.com/{activeTab}/dashboard
            </div>
            <div className="text-xs text-dark-muted font-medium">Instivra v2.4</div>
          </div>

          {/* TAB 1: ADMIN VIEW */}
          {activeTab === "admin" && (
            <div className="p-6 sm:p-10 space-y-8 animate-in fade-in duration-300">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-surface-mint border border-brand-200">
                  <div className="text-xs font-semibold text-brand-900">Total Enrolled</div>
                  <div className="text-2xl font-bold font-serif text-dark-forest mt-1">1,420</div>
                  <div className="text-[11px] text-brand-700 font-semibold mt-1">Across 18 classes</div>
                </div>
                <div className="p-4 rounded-2xl bg-surface-peach border border-orange-200">
                  <div className="text-xs font-semibold text-amber-900">Collected Fees</div>
                  <div className="text-2xl font-bold font-serif text-dark-forest mt-1">LKR 2.45M</div>
                  <div className="text-[11px] text-orange-700 font-semibold mt-1">88.5% on-time rate</div>
                </div>
                <div className="p-4 rounded-2xl bg-surface-blue border border-blue-200">
                  <div className="text-xs font-semibold text-blue-900">Delivering Teachers</div>
                  <div className="text-2xl font-bold font-serif text-dark-forest mt-1">16 Active</div>
                  <div className="text-[11px] text-blue-700 font-semibold mt-1">All allocated</div>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-xs font-semibold text-amber-900">Pending Dues</div>
                  <div className="text-2xl font-bold font-serif text-dark-forest mt-1">142 Students</div>
                  <div className="text-[11px] text-amber-700 font-semibold mt-1">Automated reminders ready</div>
                </div>
              </div>

              {/* Class Management Snapshot Table */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-4 bg-gray-50 flex items-center justify-between border-b border-gray-100">
                  <h4 className="font-serif text-sm font-bold text-dark-forest">Ongoing Classes & Assigned Teachers</h4>
                  <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                    Live Schedules
                  </span>
                </div>
                <div className="divide-y divide-gray-100 text-xs">
                  <div className="p-3.5 flex items-center justify-between hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-brand-700 font-bold flex items-center justify-center">
                        PHY
                      </div>
                      <div>
                        <div className="font-bold text-dark-forest">AL Physics - 2026 Batch</div>
                        <div className="text-gray-400 text-[11px]">Teacher: Dr. Nihal Fernando • Hall A</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-dark-forest">320 Students</div>
                      <span className="text-[10px] text-emerald-600 font-semibold">96% Fee Paid</span>
                    </div>
                  </div>

                  <div className="p-3.5 flex items-center justify-between hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                        CHEM
                      </div>
                      <div>
                        <div className="font-bold text-dark-forest">AL Chemistry - Advanced Theory</div>
                        <div className="text-gray-400 text-[11px]">Teacher: Prof. Saman Dissanayake • Hall C</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-dark-forest">280 Students</div>
                      <span className="text-[10px] text-emerald-600 font-semibold">91% Fee Paid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TEACHER VIEW */}
          {activeTab === "teacher" && (
            <div className="p-6 sm:p-10 space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-brand-50 border border-brand-200">
                <div>
                  <h4 className="font-serif text-base font-bold text-dark-forest">Welcome back, Dr. Nihal Fernando</h4>
                  <p className="text-xs text-dark-muted mt-0.5">3 Classes assigned this week • 420 active students</p>
                </div>
                <button className="px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs">
                  <Send className="w-3.5 h-3.5" /> Broadcast Notice
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-bold text-dark-forest">My Classes Overview</span>
                    <span className="text-[11px] text-brand-600 font-semibold">Weekly Schedule</span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-dark-forest">2026 AL Physics (Theory)</div>
                        <div className="text-gray-400">Saturday: 8.00 AM - 1.00 PM</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-brand-700 font-bold text-[10px]">
                        240 Students
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-dark-forest">2025 AL Physics (Revision)</div>
                        <div className="text-gray-400">Sunday: 8.00 AM - 2.00 PM</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-brand-700 font-bold text-[10px]">
                        180 Students
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-bold text-dark-forest">Resource Sharing Hub</span>
                    <span className="text-[11px] text-brand-600 font-semibold">Teacher → Student</span>
                  </div>
                  <div className="p-4 rounded-xl border border-dashed border-brand-200 bg-surface-mint/50 text-center space-y-2">
                    <FileUp className="w-6 h-6 text-brand-600 mx-auto" />
                    <div className="text-xs font-bold text-dark-forest">Upload Lecture Notes or Past Paper</div>
                    <div className="text-[10px] text-gray-500">PDF, DOCX up to 25MB • Broadcasts directly to enrolled class</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STUDENT VIEW */}
          {activeTab === "student" && (
            <div className="p-6 sm:p-10 space-y-8 animate-in fade-in duration-300">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-dark-forest">Student Portal: Kavindu Perera</h4>
                  <p className="text-xs text-dark-muted mt-0.5">Enrolled in 2 Subjects • Zero Distraction Environment</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-brand-700 text-xs font-semibold border border-emerald-200">
                  All Fees Settled ✓
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl border border-gray-100 space-y-4">
                  <span className="font-serif text-sm font-bold text-dark-forest block">Enrolled Classes</span>
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-dark-forest">AL Combined Maths</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Paid for Nov
                        </span>
                      </div>
                      <div className="text-gray-500 text-[11px]">Teacher: Eng. Anuradha Perera</div>
                      <div className="text-[10px] text-brand-600 font-medium">Digital Receipt #REC-8849 Issued</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-dark-forest">AL Physics 2026 Batch</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Paid for Nov
                        </span>
                      </div>
                      <div className="text-gray-500 text-[11px]">Teacher: Dr. Nihal Fernando</div>
                      <div className="text-[10px] text-brand-600 font-medium">Digital Receipt #REC-8891 Issued</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-gray-100 space-y-4">
                  <span className="font-serif text-sm font-bold text-dark-forest block">Recent Teacher Announcements</span>
                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-surface-mint border border-brand-200 space-y-1">
                      <div className="font-bold text-dark-forest">Rotational Motion Tutorial 04 Available</div>
                      <div className="text-gray-500 text-[11px]">Dr. Nihal Fernando uploaded study PDF</div>
                      <span className="text-[10px] text-brand-700 font-bold block mt-1">Download Material (3.4 MB) ↓</span>
                    </div>

                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center text-gray-400 text-xs py-5">
                      No peer chat available. Enjoy a focused study space!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
