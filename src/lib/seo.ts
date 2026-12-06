export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://instivra.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Instivra";
export const SITE_TITLE =
  "Instivra — Smarter Class & Education Institute Management System";
export const SITE_DESCRIPTION =
  "Instivra is an all-in-one class management platform for tuition institutes, academies, and learning centers. Automate class scheduling, track student fees with zero revenue leakage, and enable safe, distraction-free communication.";

export const SITE_KEYWORDS = [
  "Instivra",
  "Class Management System",
  "Institute Management System",
  "Tuition Class Management Software",
  "Tuition Institute Software Sri Lanka",
  "Student Fee Tracking System",
  "Teacher Portal Software",
  "Student Portal Software",
  "Academy Management Platform",
  "Education ERP Sri Lanka",
  "Class Fee Management",
  "Distraction-Free Student Communication",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How do we get started with Instivra for our institute?",
    answer:
      "Simply navigate to our 'Request Institute' page and submit your basic institute details (name, official logo, and owner contact information). Our provisioning team reviews your submission, generates your dedicated workspace, and emails you secure Institute Admin credentials to begin adding classes and teachers immediately.",
  },
  {
    question: "Can an institute have multiple Admin accounts?",
    answer:
      "Yes! While each institute begins with a primary Owner/Admin account, our platform team can provision additional sub-administrators or managers tailored to your institute's administrative structure.",
  },
  {
    question: "Why is student-to-student chat completely disabled?",
    answer:
      "Instivra is an academic operating system, not a casual social network. By disabling peer-to-peer messaging, we completely eliminate classroom cyber-bullying, gossip, cheating, and late-night distractions. Students receive announcements strictly from their verified teachers and institute administration.",
  },
  {
    question: "Can teachers see the financial or student data of other teachers?",
    answer:
      "No. Every teacher portal is strictly sandboxed. Teachers can only view the specific classes they have been assigned to deliver, the students enrolled in those classes, and their own class earnings reports.",
  },
  {
    question: "How do students and teachers receive notifications?",
    answer:
      "Notifications are delivered in real time for critical milestone events: student registration, class enrollments, fee payment receipts, and teacher class allocations. Users are notified instantly so no critical update is missed.",
  },
  {
    question: "Is Instivra accessible on mobile devices and tablets?",
    answer:
      "Yes! Instivra's web platform is 100% responsive and optimized for smartphones, iPads, tablets, and desktop workstations. Dedicated native mobile applications are also in active development on our product roadmap.",
  },
];
