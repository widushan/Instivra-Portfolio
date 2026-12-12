import { CalendarCheck, DollarSign, MessageSquareCode, Check } from "lucide-react";
import ResponsiveCardCarousel from "@/components/ResponsiveCardCarousel";

export default function BentoFeatures() {
  const features = [
    {
      title: "Class & Workflow Automation",
      subtitle: "Effortless Class Scheduling",
      description:
        "Manage timetables, allocate teachers, organize batch capacities, and enroll students with a few clicks. No more overlapping schedules or double bookings.",
      bgColor: "bg-surface-mint",
      borderColor: "border-brand-200",
      accentColor: "text-brand-600",
      iconBg: "bg-brand-500",
      icon: CalendarCheck,
      bullets: [
        "Dynamic subject & batch creation",
        "Assigned teacher timetable mapping",
        "Instant enrollment verification",
        "Real-time attendance & capacity limits",
      ],
      tag: "CORE OPERATIONS",
    },
    {
      title: "Automated Fee Tracking & Audits",
      subtitle: "Zero Revenue Leakage",
      description:
        "Instantly monitor who has paid and who has pending dues for each class. Issue automated digital receipts and send immediate payment confirmations.",
      bgColor: "bg-surface-peach",
      borderColor: "border-orange-200",
      accentColor: "text-orange-600",
      iconBg: "bg-orange-500",
      icon: DollarSign,
      bullets: [
        "Class-by-class revenue analytics",
        "Instant payment receipt generation",
        "Unpaid fee alert list for quick follow-up",
        "Transparent earnings summary for teachers",
      ],
      tag: "FINANCIAL HEALTH",
    },
    {
      title: "Controlled Academic Communication",
      subtitle: "Focus-First Messaging",
      description:
        "Send announcements, lecture notes, and urgent notices directly without chaotic WhatsApp groups. Students receive updates without peer-to-peer noise.",
      bgColor: "bg-surface-blue",
      borderColor: "border-blue-200",
      accentColor: "text-blue-600",
      iconBg: "bg-blue-500",
      icon: MessageSquareCode,
      bullets: [
        "Two-way dialogue: Admin ↔ Teachers",
        "Targeted broadcasts to single or multi-classes",
        "Document & study material distribution",
        "100% privacy-safe: No student-to-student chat",
      ],
      tag: "SAFE COMMUNICATION",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            {/* <Zap className="w-3.5 h-3.5 text-brand-500" /> */}
            Key Features & Benefits
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Designed to Solve The Real Bottlenecks of Running an Institute
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Say goodbye to fragmented spreadsheets, lost payment slips, and distracting chat groups.
            Instivra centralizes every operational pillar under one roof.
          </p>
        </div>

        {/* 3-Card Grid (Desktop) / Auto & Arrow Horizontal Carousel (<768px) */}
        <div className="mt-16">
          <ResponsiveCardCarousel
            ariaLabel="Key features and benefits"
            desktopBreakpoint="md"
            desktopGridClassName="md:grid md:grid-cols-3 md:gap-8"
            autoPlayInterval={4200}
          >
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`h-full rounded-3xl p-7 sm:p-8 border ${item.bgColor} ${item.borderColor} shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5`}
                >
                  <div>
                    {/* Card Header & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/80 text-dark-forest border border-black/5">
                        {item.tag}
                      </span>
                      <div className={`w-12 h-12 rounded-2xl ${item.iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <span className={`text-xs font-bold uppercase tracking-wider ${item.accentColor} block mb-1`}>
                      {item.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-dark-forest mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-dark-muted leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Bullet points */}
                    <ul className="space-y-3 pt-4 border-t border-black/5">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-dark-forest font-medium">
                          <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 border border-brand-200">
                            <Check className="w-2.5 h-2.5 text-brand-600 stroke-[3]" />
                          </div>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <div className="h-1 w-12 bg-dark-forest/20 rounded-full group-hover:w-full group-hover:bg-brand-500 transition-all duration-300" />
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
