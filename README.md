<div align="center">

<a href="https://instivra.vercel.app/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/images/footer-logo.png" />
    <source media="(prefers-color-scheme: light)" srcset="./public/images/instivra-logo.png" />
    <img src="./public/images/instivra-logo.png" alt="Instivra — Smart Institute Management" width="320" />
  </picture>
</a>

<h3>Smarter Management. Stronger Classes. Brighter Minds.</h3>

<p>
  <strong>The official marketing &amp; onboarding showcase for Instivra</strong> — an all-in-one Class &amp; Education Institute Management System engineered for tuition centers, academies, and private learning hubs.
</p>

<p>
  <a href="https://instivra.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-instivra.vercel.app-1FBF84?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://instivra.vercel.app/request-institute">
    <img src="https://img.shields.io/badge/Request%20Institute-Onboard%20Now-0F2A24?style=for-the-badge&logo=rocket&logoColor=1FBF84" alt="Request Institute" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-14.2-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=0F2A24" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/SEO-Google%20Rich%20Results%20Verified-1FBF84?style=flat-square&logo=google&logoColor=white" alt="SEO Ready" />
</p>

<p>
  <a href="#-about-instivra">About</a> &bull;
  <a href="#-visual-preview">Preview</a> &bull;
  <a href="#-core-platform-capabilities">Capabilities</a> &bull;
  <a href="#-design-system">Design System</a> &bull;
  <a href="#-seo--performance">SEO</a> &bull;
  <a href="#-getting-started">Getting Started</a>
</p>

</div>

---

## ✨ About Instivra

Running a growing tuition institute or academy often means juggling fragmented spreadsheets, untracked class fees, and chaotic WhatsApp groups. **Instivra** replaces administrative friction with one unified, role-based operating system.

This repository powers the **Instivra Product Showcase & Institute Onboarding Website** ([instivra.vercel.app](https://instivra.vercel.app/)):

- **Single-Page Product Showcase (`/`)** — High-converting landing experience walking institute owners, educators, and parents through core workflows, role portals, interactive dashboard previews, controlled messaging, and verified testimonials.
- **Dedicated Onboarding Flow (`/request-institute`)** — Focused institute registration portal with live logo upload preview, institution details, and administrator contact capture.

---

## 🖼️ Visual Preview

<div align="center">
  <a href="https://instivra.vercel.app/">
    <img src="./public/images/instivra-logo.png" alt="Instivra Brand Mark" width="180" />
  </a>
  <p><em>Experience the live interactive landing page at <a href="https://instivra.vercel.app/"><strong>https://instivra.vercel.app/</strong></a></em></p>
</div>

<details>
<summary><strong>📸 Click to expand the Full-Page Landing Showcase Screenshot</strong></summary>
<br />
<div align="center">
  <img src="./docs/instivra-preview.jpg" alt="Instivra Full Landing Page Preview" width="420" />
</div>
</details>

---

## 🧩 Core Platform Capabilities

### 1. Three Purpose-Built Stakeholder Portals

| Portal | Designed For | Key Capabilities |
| :--- | :--- | :--- |
| **🏫 Institute Admin** | Institute Owners & Management | Register teachers & students, create classes, assign delivering teachers, audit fee collections vs. dues, and broadcast announcements. |
| **👨‍🏫 Teacher Portal** | Educators & Tutors | View assigned classes, enrolled student counts, personal payment analytics, and distribute revision PDFs & class notices. |
| **🎓 Student Portal** | Students & Parents | Track enrolled classes, subject teachers, real-time fee payment status (`Paid` / `Due`) with digital receipts — in a **0% distraction** space. |

### 2. Controlled Communication Access Matrix

Instivra eliminates noisy, unmoderated group chats by enforcing strict role-level messaging rules:

| Channel | Direction | Purpose |
| :--- | :---: | :--- |
| **Admin ⇄ Teacher** | Bidirectional | Real-time schedule coordination, curriculum planning, and student progress reviews |
| **Admin → Student** | One-Way Broadcast | Official notices, holiday schedules, and documents to individual, selected, or all students |
| **Teacher → Student** | One-Way Resource Hub | Lecture notes, past papers, homework, and class reminders per batch or student |
| **Student ✖ Student** | **Blocked** | Zero peer-to-peer chatting — protecting academic focus and student safety |

### 3. Automated Real-Time Notification Triggers

- 🔔 **Student Registration** — Instant credentials & onboarding welcome upon registration.
- 🔔 **Class Enrollment** — Immediate batch schedule, hall, and teacher details.
- 🔔 **Fee Payment Confirmation** — Automated digital receipt & balance clearance alert.
- 🔔 **Teacher Class Assignment** — Instant timetable & syllabus notification to the assigned teacher.

---

## 🎨 Design System

Crafted for warmth, academic authority, and modern SaaS clarity:

| Token | Hex | Usage |
| :--- | :---: | :--- |
| **Primary Emerald** | `#1FBF84` | Primary CTAs, active indicators, glow accents |
| **Deep Forest** | `#0F2A24` | Editorial headings, dark contrasts, footer |
| **Soft Mint** | `#E8F8F1` | Hero radial gradients, operational highlight cards |
| **Warm Peach** | `#FDF1EA` | Financial & fee audit feature cards |
| **Sky Blue** | `#EAF2FD` | Safe communication & student portal accents |

- **Display / Headings**: `Playfair Display` (Editorial Serif)
- **Body / Interface**: `Plus Jakarta Sans` (Clean Geometric Sans)
- **Icons**: `Lucide React`

---

## 🔍 SEO & Performance

Built with production-grade Next.js App Router SEO out of the box and verified via **Google Search Console** & **Google Rich Results Test**:

- **Metadata & Social Previews**: Root & route-level metadata (`metadataBase`, canonical URLs, `openGraph`, `twitter`) plus dynamic `1200×630` branded `opengraph-image.tsx` & `twitter-image.tsx`.
- **Structured Data (JSON-LD)**: `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, and `BreadcrumbList` schemas for Google Rich Snippets.
- **Crawler Discovery**: Auto-generated [`/sitemap.xml`](https://instivra.vercel.app/sitemap.xml), [`/robots.txt`](https://instivra.vercel.app/robots.txt), and [`/manifest.webmanifest`](https://instivra.vercel.app/manifest.webmanifest).
- **Favicon Suite**: Complete `favicon.ico`, `favicon.svg`, `96×96`, `apple-touch-icon.png` (`180×180`), and maskable PWA icons (`192×192`, `512×512`).
- **Core Web Vitals**: `next/image` asset optimization, `preconnect` font loading, and clean semantic heading hierarchy (`h1 → h2 → h3`).

---

## 📁 Project Structure

```text
Marketing-Web/
├── docs/
│   └── instivra-preview.jpg        # Full-page showcase preview for README
├── public/
│   ├── favicon.ico                 # Root favicon for browsers & crawlers
│   ├── google84e3b8b00896c598.html # Google Search Console verification
│   └── images/
│       ├── instivra-logo.png       # Primary light-background brand logo
│       ├── footer-logo.png         # White-text dark-background brand logo
│       ├── hero-student.webp       # Hero cutout illustration
│       ├── avatar1..3.avif         # Educator social proof avatars
│       └── favicon/                # Full SVG/PNG/PWA icon suite
└── src/
    ├── app/
    │   ├── layout.tsx              # Global metadata, icons, fonts, Navbar & Footer
    │   ├── page.tsx                # Landing showcase + Home JSON-LD
    │   ├── globals.css             # Tailwind layers, glassmorphism & gradients
    │   ├── manifest.ts             # Dynamic Web App Manifest
    │   ├── robots.ts               # Search crawler rules
    │   ├── sitemap.ts              # Dynamic XML sitemap
    │   ├── opengraph-image.tsx     # Dynamic 1200x630 OG preview card
    │   ├── twitter-image.tsx       # Dynamic 1200x630 Twitter preview card
    │   └── request-institute/
    │       ├── layout.tsx          # Route metadata + Breadcrumb JSON-LD
    │       └── page.tsx            # Interactive Institute Onboarding form
    ├── components/
    │   ├── Navbar.tsx              # Sticky glassmorphic navigation bar
    │   ├── HeroSection.tsx         # Split hero with cutout & floating badges
    │   ├── BentoFeatures.tsx       # 3-pillar pastel bento feature grid
    │   ├── RolesSection.tsx        # Interactive 3-role tabs & permissions
    │   ├── CommunicationSection.tsx# Messaging matrix & notification triggers
    │   ├── DashboardPreview.tsx    # Interactive Admin / Teacher / Student UI tabs
    │   ├── HowItWorks.tsx          # 4-step institute onboarding workflow
    │   ├── TestimonialsSection.tsx # Director, lecturer & parent reviews
    │   ├── FaqSection.tsx          # Accessible accordion synced with FAQ schema
    │   ├── CtaBanner.tsx           # Gradient conversion banner
    │   ├── Footer.tsx              # Deep forest footer with contact & links
    │   └── HomeJsonLd.tsx          # Structured data (Schema.org JSON-LD)
    └── lib/
        └── seo.ts                  # Central site URL, metadata & FAQ source
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- **npm** `v9+`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/widushan/Instivra-Portfolio.git
cd Instivra-Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Environment Variables (Optional)

Create a `.env.local` file if deploying to a custom domain:

```env
NEXT_PUBLIC_SITE_URL=https://instivra.vercel.app
```

### Production Build

```bash
npm run build
npm run start
```

---

## 🗺️ Product Roadmap

- [x] **Phase 1** — Instivra Marketing Showcase, Onboarding Request Portal & Technical SEO (`Next.js`)
- [ ] **Phase 2** — Core Multi-Tenant Institute Management Web Platform (`Laravel` + `React` + `Filament`)
- [ ] **Phase 3** — Native Mobile Applications for Teachers, Students & Parents

---

<div align="center">

Built with care by **[Pasindu Widushan](https://github.com/widushan)**

⭐ If you find **Instivra** inspiring, consider giving this repository a star!

</div>
