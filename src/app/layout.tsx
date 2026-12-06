import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Instivra - Smarter Class & Education Institute Management System",
  description:
    "Instivra is an all-in-one class management platform designed for education institutes, academies, and tuition centers. Streamline scheduling, automated fee tracking, and controlled communications.",
  keywords: [
    "Instivra",
    "Class Management System",
    "Tuition Institute Software",
    "Institute Management Sri Lanka",
    "Student Fee Tracking",
    "Teacher Portal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col selection:bg-brand-500 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
