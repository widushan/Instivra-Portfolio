import { Star, Quote, CheckCircle2 } from "lucide-react";
import ResponsiveCardCarousel from "@/components/ResponsiveCardCarousel";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. K. S. Wickramasinghe",
      role: "Managing Director",
      institute: "Apex Royal Academy, Colombo",
      rating: 5,
      quote:
        "Before Instivra, our administration struggled to track which students had paid fees across 14 different subject batches. Instivra gave us complete transparency. Our fee collection rate rose to 96% in the very first month, and our teachers love the isolated broadcast tool.",
      avatarBg: "bg-brand-500",
      avatarInitials: "KW",
    },
    {
      name: "Prof. Saman Dissanayake",
      role: "Senior Chemistry Lecturer",
      institute: "Sipnena Educational Complex, Kandy",
      rating: 5,
      quote:
        "The ability to send revision tutorials and lecture announcements directly to my 450+ students without messy WhatsApp groups is a game changer. The students don't get distracted, and my notifications reach them with 100% reliability.",
      avatarBg: "bg-emerald-700",
      avatarInitials: "SD",
    },
    {
      name: "Sachini Gamage (Parent)",
      role: "Parent of AL 2026 Student",
      institute: "Horizon Higher Education, Galle",
      rating: 5,
      quote:
        "As a parent, I immediately receive a notification the moment my son's class fees are paid. The digital receipts are stored securely on his profile, and knowing that students cannot message each other gives us immense peace of mind.",
      avatarBg: "bg-teal-600",
      avatarInitials: "SG",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#FAFCFB] border-t border-brand-100/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            {/* <Star className="w-3.5 h-3.5 text-brand-500 fill-brand-500" /> */}
            <span>Proven Success Stories</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-forest tracking-tight">
            Hear From Our Happy Institute Leaders & Educators
          </h2>
          <p className="text-dark-muted text-base sm:text-lg">
            Discover how institutes of all sizes have elevated their administrative efficiency, student safety, and revenue management.
          </p>
        </div>

        {/* 3 Testimonials Cards Grid (Desktop) / Auto & Arrow Horizontal Carousel (<768px) */}
        <ResponsiveCardCarousel
          ariaLabel="Institute leader and educator testimonials"
          desktopBreakpoint="md"
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-8"
          autoPlayInterval={4600}
        >
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="h-full rounded-3xl p-7 sm:p-8 bg-white border border-brand-100 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative"
            >
              {/* Quote Icon watermark */}
              <div className="absolute top-6 right-6 text-brand-100 group-hover:text-brand-200 transition-colors pointer-events-none">
                <Quote className="w-10 h-10 fill-current opacity-40" />
              </div>

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-dark-forest ml-1">5.0</span>
                </div>

                {/* Quote Text */}
                <p className="text-sm text-dark-forest/80 leading-relaxed italic mb-8 relative z-10">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-gray-100 flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-2xl ${test.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}>
                  {test.avatarInitials}
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-dark-forest flex items-center gap-1.5">
                    {test.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-500" />
                  </h3>
                  <div className="text-[11px] text-brand-600 font-semibold">{test.role}</div>
                  <div className="text-[10px] text-dark-muted">{test.institute}</div>
                </div>
              </div>
            </div>
          ))}
        </ResponsiveCardCarousel>

      </div>
    </section>
  );
}
