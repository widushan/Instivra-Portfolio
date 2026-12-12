import {
  ArrowLeftRight,
  ArrowRight,
  Ban,
  Bell,
  CheckCircle2,
  FileText,
  ShieldCheck,
  UserPlus,
  BookOpen,
  Receipt,
  UserCheck
} from "lucide-react";
import ResponsiveCardCarousel from "@/components/ResponsiveCardCarousel";

export default function CommunicationSection() {
  const commMatrix = [
    {
      from: "Institute Admin",
      to: "Teachers",
      type: "Bidirectional (2-Way)",
      badge: "Full Two-Way Dialogue",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description: "Admins and teachers coordinate schedules, student performances, and curriculum planning back and forth in real time.",
      icon: ArrowLeftRight,
      directionText: "Admin ⇄ Teacher",
    },
    {
      from: "Institute Admin",
      to: "Students",
      type: "One-Way Broadcast",
      badge: "Targeted Announcements",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      description: "Broadcast urgent notices, holiday schedules, or documents to an individual student, a custom selection, or all institute students.",
      icon: ArrowRight,
      directionText: "Admin → Student",
    },
    {
      from: "Teacher",
      to: "Enrolled Students",
      type: "One-Way Resource Distribution",
      badge: "Class & Lecture Updates",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      description: "Send lecture notes, homework, revision papers, and class reminders to a specific student, selected classes, or all enrolled batches.",
      icon: ArrowRight,
      directionText: "Teacher → Student",
    },
    {
      from: "Student",
      to: "Other Students",
      type: "Zero Peer Messaging",
      badge: "Strictly Blocked",
      badgeColor: "bg-red-100 text-red-800 border-red-200",
      description: "Students cannot message one another inside the platform. Eliminates distraction, peer pressure, and non-academic chatter completely.",
      icon: Ban,
      directionText: "Student ✖ Student",
    },
  ];

  const notificationTriggers = [
    {
      title: "Student Registration",
      recipient: "To Student & Parent",
      trigger: "When Admin registers a new student profile",
      description: "Student receives instant login credentials and welcome instructions.",
      icon: UserPlus,
      color: "bg-emerald-500",
    },
    {
      title: "Class Enrollment",
      recipient: "To Student",
      trigger: "When Student is assigned to a subject class",
      description: "Student is notified of the batch schedule, room, and teacher details.",
      icon: BookOpen,
      color: "bg-blue-500",
    },
    {
      title: "Fee Payment Confirmation",
      recipient: "To Student & Admin",
      trigger: "When class monthly fee is recorded",
      description: "Instant automated digital receipt and balance clearance confirmation.",
      icon: Receipt,
      color: "bg-amber-500",
    },
    {
      title: "Teacher Class Assignment",
      recipient: "To Delivering Teacher",
      trigger: "When Admin allocates teacher to deliver a class",
      description: "Teacher gets immediate timetable notification with batch syllabus details.",
      icon: UserCheck,
      color: "bg-purple-500",
    },
  ];

  return (
    <section id="communication" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            {/* <ShieldCheck className="w-3.5 h-3.5 text-brand-500" /> */}
            <span>Academic Integrity & Safety</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Controlled Communication & Real-time Notifications
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Say goodbye to noisy WhatsApp groups where urgent notices get lost. Instivra enforces structured, role-based channels with instant event notifications.
          </p>
        </div>

        {/* Communication Rules Matrix */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-forest flex items-center gap-2">
              <span>Channel Access Matrix</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 font-sans font-semibold border border-brand-200">
                Rule-Based Security
              </span>
            </h3>
          </div>

          <ResponsiveCardCarousel
            ariaLabel="Channel access matrix"
            desktopBreakpoint="md"
            desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6"
            autoPlayInterval={4000}
          >
            {commMatrix.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="h-full rounded-3xl p-6 bg-[#FAFCFB] border border-brand-100 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-wider font-mono text-dark-forest bg-white px-3 py-1 rounded-lg border border-brand-100 shadow-xs">
                        {item.directionText}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border inline-block mb-2 ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-dark-forest">
                        {item.type}
                      </h4>
                      <p className="text-xs text-dark-muted mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-100/70 text-[11px] font-semibold text-brand-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Enforced at API & UI Level</span>
                  </div>
                </div>
              );
            })}
          </ResponsiveCardCarousel>
        </div>

        {/* Real-time Notification Engine */}
        <div className="mt-20 rounded-3xl bg-surface-mint p-6 sm:p-10 md:p-12 border border-brand-200/80">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-brand-800 text-xs font-bold uppercase tracking-wider border border-brand-200 mb-3">
              <Bell className="w-3.5 h-3.5 text-brand-600 animate-bounce" />
              <span>Instant Event Triggers</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark-forest">
              Automatic Notification Engine
            </h3>
            <p className="text-sm text-dark-muted mt-2">
              Critical events trigger immediate push and in-app alerts so nobody misses a deadline, payment status, or schedule change.
            </p>
          </div>

          <ResponsiveCardCarousel
            ariaLabel="Automatic notification triggers"
            desktopBreakpoint="md"
            desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6"
            autoPlayInterval={4400}
          >
            {notificationTriggers.map((trig, tIdx) => {
              const Icon = trig.icon;
              return (
                <div
                  key={tIdx}
                  className="h-full rounded-2xl p-6 bg-white border border-brand-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-xl ${trig.color} text-white flex items-center justify-center mb-4 shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 block mb-1">
                      {trig.recipient}
                    </span>
                    <h4 className="font-serif text-base font-bold text-dark-forest mb-2">
                      {trig.title}
                    </h4>
                    <p className="text-xs text-dark-muted leading-relaxed">
                      {trig.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 text-[10px] text-dark-muted italic">
                    Trigger: {trig.trigger}
                  </div>
                </div>
              );
            })}
          </ResponsiveCardCarousel>
        </div>

      </div>
    </section>
  );
}
